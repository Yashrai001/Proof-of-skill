import uuid
from pathlib import Path
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.config import settings
from app.core.database import get_db
from app.models.resume import Resume
from app.models.skill import Skill, SkillStatus
from app.models.skill_evidence import SkillEvidence
from app.models.user import User
from app.schemas.resume import (
    ResumeExtractionResponse,
    ResumeParseResponse,
    ResumeUploadResponse,
)
from app.services.resume_extraction import extract_resume_text
from app.services.resume_parser import parse_resume_text
from app.services.resume_storage import remove_stored_file, save_resume_file

router = APIRouter(prefix="/resumes", tags=["Resumes"])


@router.post(
    "/upload",
    response_model=ResumeUploadResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Upload a PDF or DOCX resume",
)
def upload_resume(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Resume:
    original_filename, storage_key, file_type, size_bytes, checksum = save_resume_file(
        upload=file,
        user_id=current_user.id,
        storage_root=settings.resume_storage_dir,
        max_bytes=settings.max_resume_upload_bytes,
    )

    resume = Resume(
        user_id=current_user.id,
        title=Path(original_filename).stem or original_filename,
        original_filename=original_filename,
        storage_key=storage_key,
        file_type=file_type,
        file_size_bytes=size_bytes,
        sha256_checksum=checksum,
        upload_status="uploaded",
    )

    try:
        db.add(resume)
        db.commit()
        db.refresh(resume)
    except Exception as exc:
        db.rollback()
        remove_stored_file(settings.resume_storage_dir, storage_key)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to save resume metadata.",
        ) from exc

    return resume


@router.post(
    "/{resume_id}/extract",
    response_model=ResumeExtractionResponse,
    summary="Extract text from a previously uploaded PDF or DOCX resume",
)
def extract_resume(
    resume_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ResumeExtractionResponse:
    resume = db.get(Resume, resume_id)
    if resume is None or resume.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found.",
        )

    if not resume.storage_key or not resume.file_type:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume has no uploaded file to extract.",
        )

    root_path = Path(settings.resume_storage_dir).resolve()
    target_path = (root_path / resume.storage_key).resolve()
    if root_path not in target_path.parents or not target_path.is_file():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Stored resume file not found.",
        )

    result = extract_resume_text(target_path, resume.file_type)
    if result.extraction_status == "error":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=result.warnings[0] if result.warnings else "Failed to extract resume text.",
        )

    return ResumeExtractionResponse(
        resume_id=resume.id,
        filename=resume.original_filename or resume.title,
        file_type=resume.file_type,
        extraction_status=result.extraction_status,
        page_count=result.page_count,
        character_count=result.character_count,
        extracted_text=result.extracted_text,
        warnings=result.warnings,
    )


@router.post(
    "/{resume_id}/parse",
    response_model=ResumeParseResponse,
    summary="Deterministically parse structured sections from an uploaded resume",
)
def parse_resume(
    resume_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ResumeParseResponse:
    resume = db.get(Resume, resume_id)
    if resume is None or resume.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found.",
        )

    if not resume.storage_key or not resume.file_type:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume has no uploaded file to parse.",
        )

    root_path = Path(settings.resume_storage_dir).resolve()
    target_path = (root_path / resume.storage_key).resolve()
    if root_path not in target_path.parents or not target_path.is_file():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Stored resume file not found.",
        )

    extraction = extract_resume_text(target_path, resume.file_type)
    if extraction.extraction_status == "error":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=extraction.warnings[0] if extraction.warnings else "Failed to extract resume text.",
        )

    parsed = parse_resume_text(extraction.extracted_text)
    all_warnings = list(extraction.warnings) + list(parsed["warnings"])

    snapshot = {
        "personal_information": parsed["personal_information"],
        "education": parsed["education"],
        "experience": parsed["experience"],
        "projects": parsed["projects"],
        "certifications": parsed["certifications"],
        "skills": parsed["skills"],
        "parsing_metadata": {
            "parser_version": "1.0",
            "status": "completed",
        },
    }

    try:
        resume.parsed_data = snapshot

        evidence_ref = str(resume.id)
        for item in parsed["skills"]:
            skill_name = item["name"].strip()
            existing_skill = db.scalar(
                select(Skill).where(
                    Skill.user_id == current_user.id,
                    func.lower(Skill.name) == skill_name.lower(),
                )
            )
            if existing_skill is None:
                skill = Skill(
                    user_id=current_user.id,
                    name=skill_name,
                    category=item.get("category"),
                    status=SkillStatus.UNVERIFIED,
                )
                db.add(skill)
                db.flush()
            else:
                # Never downgrade or overwrite existing skill status
                skill = existing_skill

            existing_ev = db.scalar(
                select(SkillEvidence).where(
                    SkillEvidence.skill_id == skill.id,
                    SkillEvidence.evidence_type == "resume_claim",
                    SkillEvidence.evidence_reference == evidence_ref,
                )
            )
            if existing_ev is None:
                db.add(
                    SkillEvidence(
                        skill_id=skill.id,
                        assessment_id=None,
                        evidence_type="resume_claim",
                        evidence_reference=evidence_ref,
                        description=f"Extracted from resume: {resume.original_filename or resume.title}",
                    )
                )

        db.commit()
        db.refresh(resume)
    except Exception as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to persist parsed resume data.",
        ) from exc

    return ResumeParseResponse(
        resume_id=resume.id,
        filename=resume.original_filename or resume.title,
        file_type=resume.file_type,
        extraction_status=extraction.extraction_status,
        personal_information=parsed["personal_information"],
        education=parsed["education"],
        experience=parsed["experience"],
        projects=parsed["projects"],
        certifications=parsed["certifications"],
        skills=parsed["skills"],
        warnings=all_warnings,
    )

