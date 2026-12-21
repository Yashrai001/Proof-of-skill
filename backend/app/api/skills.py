import uuid
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.skill import Skill, SkillStatus
from app.models.skill_evidence import SkillEvidence
from app.models.user import User
from app.schemas.skill import (
    SkillDetailResponse,
    SkillEvidenceResponse,
    SkillGraphNode,
    SkillGraphNodeData,
    SkillGraphNodePosition,
    SkillGraphResponse,
    SkillListResponse,
    SkillSummaryResponse,
)

router = APIRouter(prefix="/skills", tags=["Skills"])

STATUS_LABELS: dict[SkillStatus, str] = {
    SkillStatus.VERIFIED: "Verified",
    SkillStatus.PARTIALLY_VERIFIED: "Partially Verified",
    SkillStatus.UNVERIFIED: "Unverified",
    SkillStatus.SELF_REPORTED: "Self-Reported",
    SkillStatus.MISSING: "Missing",
}

GRAPH_COLUMNS = 3
GRAPH_X_START = 40
GRAPH_Y_START = 40
GRAPH_X_STEP = 260
GRAPH_Y_STEP = 150


def _evidence_summary(count: int) -> str:
    if count <= 0:
        return "No evidence recorded yet"
    if count == 1:
        return "1 evidence record"
    return f"{count} evidence records"


@router.get(
    "",
    response_model=SkillListResponse,
    summary="List authenticated user's skills with evidence counts",
)
def list_skills(
    status_filter: SkillStatus | None = Query(default=None, alias="status"),
    category: str | None = Query(default=None),
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> SkillListResponse:
    filters = [Skill.user_id == current_user.id]
    if status_filter is not None:
        filters.append(Skill.status == status_filter)
    if category is not None and category.strip():
        filters.append(func.lower(Skill.category) == category.strip().lower())

    total = db.scalar(select(func.count(Skill.id)).where(*filters)) or 0

    stmt = (
        select(Skill, func.count(SkillEvidence.id).label("evidence_count"))
        .outerjoin(SkillEvidence, SkillEvidence.skill_id == Skill.id)
        .where(*filters)
        .group_by(Skill.id)
        .order_by(func.lower(Skill.name), Skill.id)
        .limit(limit)
        .offset(offset)
    )
    rows = db.execute(stmt).all()

    items = [
        SkillSummaryResponse(
            id=skill.id,
            name=skill.name,
            category=skill.category,
            status=skill.status,
            description=skill.description,
            evidence_count=int(ev_count or 0),
            created_at=skill.created_at,
            updated_at=skill.updated_at,
        )
        for skill, ev_count in rows
    ]

    return SkillListResponse(items=items, total=int(total), limit=limit, offset=offset)


@router.get(
    "/graph",
    response_model=SkillGraphResponse,
    summary="Return React Flow compatible skill graph for the authenticated user",
)
def get_skill_graph(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> SkillGraphResponse:
    stmt = (
        select(Skill, func.count(SkillEvidence.id).label("evidence_count"))
        .outerjoin(SkillEvidence, SkillEvidence.skill_id == Skill.id)
        .where(Skill.user_id == current_user.id)
        .group_by(Skill.id)
        .order_by(func.lower(Skill.name), Skill.id)
    )
    rows = db.execute(stmt).all()

    nodes: list[SkillGraphNode] = []
    for idx, (skill, ev_count) in enumerate(rows):
        count = int(ev_count or 0)
        col = idx % GRAPH_COLUMNS
        row = idx // GRAPH_COLUMNS
        nodes.append(
            SkillGraphNode(
                id=str(skill.id),
                type="skillNode",
                position=SkillGraphNodePosition(
                    x=GRAPH_X_START + col * GRAPH_X_STEP,
                    y=GRAPH_Y_START + row * GRAPH_Y_STEP,
                ),
                data=SkillGraphNodeData(
                    label=skill.name,
                    category=skill.category or "Uncategorized",
                    status=STATUS_LABELS.get(skill.status, "Unverified"),
                    raw_status=skill.status,
                    score=0,
                    description=skill.description,
                    evidence=_evidence_summary(count),
                    evidence_count=count,
                ),
            )
        )

    # No skill-to-skill relationship table exists yet; never fabricate edges.
    return SkillGraphResponse(nodes=nodes, edges=[])


@router.get(
    "/{skill_id}",
    response_model=SkillDetailResponse,
    summary="Get a single skill and its evidence records for the authenticated user",
)
def get_skill_detail(
    skill_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> SkillDetailResponse:
    skill = db.scalar(
        select(Skill).where(Skill.id == skill_id, Skill.user_id == current_user.id)
    )
    if skill is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Skill not found.",
        )

    evidence_rows = db.scalars(
        select(SkillEvidence)
        .where(SkillEvidence.skill_id == skill.id)
        .order_by(SkillEvidence.created_at.desc(), SkillEvidence.id)
    ).all()

    return SkillDetailResponse(
        id=skill.id,
        name=skill.name,
        category=skill.category,
        status=skill.status,
        description=skill.description,
        evidence_count=len(evidence_rows),
        evidence=[SkillEvidenceResponse.model_validate(ev) for ev in evidence_rows],
        created_at=skill.created_at,
        updated_at=skill.updated_at,
    )

