from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.skill import SkillStatus


class JobAnalyzeRequest(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)

    title: str | None = Field(default=None, max_length=200)
    company: str | None = Field(default=None, max_length=200)
    description: str = Field(..., min_length=20, max_length=12_000)

    @field_validator("title", "company", mode="before")
    @classmethod
    def strip_optional_text(cls, value: object) -> object:
        if isinstance(value, str):
            trimmed = value.strip()
            return trimmed or None
        return value

    @field_validator("description", mode="before")
    @classmethod
    def strip_description(cls, value: object) -> object:
        if isinstance(value, str):
            trimmed = value.strip()
            if not trimmed:
                raise ValueError("Job description cannot be empty or whitespace-only")
            return trimmed
        return value


class JobSkillItem(BaseModel):
    name: str
    category: str | None = None


class JobMatchItem(BaseModel):
    name: str
    category: str | None = None
    status: SkillStatus


class JobMatchCounts(BaseModel):
    verified: int
    partially_verified: int
    partial: int
    unverified: int
    self_reported: int
    missing: int
    matched: int
    total_required: int


class JobAnalyzeResponse(BaseModel):
    score: int
    summary: str
    counts: JobMatchCounts
    required_skills: list[JobSkillItem]
    verified: list[JobMatchItem]
    partially_verified: list[JobMatchItem]
    unverified: list[JobMatchItem]
    self_reported: list[JobMatchItem]
    missing: list[JobMatchItem]
    ai_used: bool

