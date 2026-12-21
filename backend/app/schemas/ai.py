from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, field_validator

ApprovedSkillCategory = Literal[
    "Programming Languages",
    "Frontend Development",
    "Backend Development",
    "Databases",
    "Cloud & DevOps",
    "Data Science & AI",
    "Cybersecurity",
    "Tools & Technologies",
    "Other Technical Skills",
]

APPROVED_SKILL_CATEGORIES: tuple[str, ...] = (
    "Programming Languages",
    "Frontend Development",
    "Backend Development",
    "Databases",
    "Cloud & DevOps",
    "Data Science & AI",
    "Cybersecurity",
    "Tools & Technologies",
    "Other Technical Skills",
)


class ExtractedSkillItem(BaseModel):
    """Single skill claim returned by local AI extraction (never carries verification status)."""

    model_config = ConfigDict(extra="forbid", strict=True)

    name: str = Field(..., min_length=1, max_length=60)
    category: ApprovedSkillCategory

    @field_validator("name", mode="before")
    @classmethod
    def strip_name(cls, value: object) -> object:
        if isinstance(value, str):
            trimmed = value.strip()
            if not trimmed:
                raise ValueError("Skill name cannot be empty or whitespace-only")
            return trimmed
        return value


class AISkillExtractionResult(BaseModel):
    """Validated wrapper for AI-extracted resume skill claims."""

    model_config = ConfigDict(extra="forbid", strict=True)

    skills: list[ExtractedSkillItem] = Field(..., max_length=100)

