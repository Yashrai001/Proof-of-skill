import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict

from app.models.skill import SkillStatus


class SkillEvidenceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    skill_id: uuid.UUID
    assessment_id: uuid.UUID | None = None
    evidence_type: str
    evidence_reference: str | None = None
    description: str | None = None
    created_at: datetime


class SkillSummaryResponse(BaseModel):
    id: uuid.UUID
    name: str
    category: str | None = None
    status: SkillStatus
    description: str | None = None
    evidence_count: int
    created_at: datetime
    updated_at: datetime


class SkillListResponse(BaseModel):
    items: list[SkillSummaryResponse]
    total: int
    limit: int
    offset: int


class SkillDetailResponse(BaseModel):
    id: uuid.UUID
    name: str
    category: str | None = None
    status: SkillStatus
    description: str | None = None
    evidence_count: int
    evidence: list[SkillEvidenceResponse]
    created_at: datetime
    updated_at: datetime


class SkillGraphNodePosition(BaseModel):
    x: int
    y: int


class SkillGraphNodeData(BaseModel):
    label: str
    category: str
    status: str
    raw_status: SkillStatus
    score: int = 0
    description: str | None = None
    evidence: str
    evidence_count: int


class SkillGraphNode(BaseModel):
    id: str
    type: str = "skillNode"
    position: SkillGraphNodePosition
    data: SkillGraphNodeData


class SkillGraphEdge(BaseModel):
    id: str
    source: str
    target: str


class SkillGraphResponse(BaseModel):
    nodes: list[SkillGraphNode]
    edges: list[SkillGraphEdge]

