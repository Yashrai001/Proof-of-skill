import asyncio
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.skill import Skill
from app.models.user import User
from app.schemas.job import JobAnalyzeRequest, JobAnalyzeResponse
from app.services.job_analyzer import (
    analyze_job_gap,
    extract_deterministic_job_skills,
    merge_job_skills,
)
from app.services.ollama_skill_extractor import extract_skills_with_ollama

router = APIRouter(prefix="/jobs", tags=["Jobs"])


def _run_ai_job_skill_extraction(description: str) -> list[dict[str, str]]:
    """Safely run the async Ollama extractor from a sync FastAPI worker thread."""
    try:
        asyncio.get_running_loop()
        return []
    except RuntimeError:
        pass

    try:
        return asyncio.run(extract_skills_with_ollama(description))
    except Exception:
        return []


@router.post(
    "/analyze",
    response_model=JobAnalyzeResponse,
    summary="Analyze a job description against the authenticated user's stored skills",
)
def analyze_job(
    payload: JobAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> JobAnalyzeResponse:
    user_id = current_user.id

    deterministic_skills = extract_deterministic_job_skills(payload.description)

    # End any active read transaction before potentially slow Ollama inference.
    db.rollback()

    ai_skills = _run_ai_job_skill_extraction(payload.description)
    required_skills, ai_used = merge_job_skills(deterministic_skills, ai_skills)

    try:
        user_skills = db.scalars(
            select(Skill).where(Skill.user_id == user_id)
        ).all()
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve user skills for job analysis.",
        ) from exc

    result = analyze_job_gap(
        required_skills=required_skills,
        user_skills=user_skills,
        title=payload.title,
        company=payload.company,
        ai_used=ai_used,
    )
    return JobAnalyzeResponse.model_validate(result)

