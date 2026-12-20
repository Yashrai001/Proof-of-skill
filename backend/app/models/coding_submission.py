import uuid
from datetime import datetime
from typing import Any
from sqlalchemy import DateTime, ForeignKey, JSON, String, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import UUIDPrimaryKeyMixin, utcnow


class CodingSubmission(Base, UUIDPrimaryKeyMixin):
    __tablename__ = "coding_submissions"

    assessment_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("assessments.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    problem_identifier: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    programming_language: Mapped[str] = mapped_column(String(50), nullable=False)
    source_code: Mapped[str] = mapped_column(Text, nullable=False)
    execution_status: Mapped[str] = mapped_column(String(50), default="pending", nullable=False)
    evaluation_result: Mapped[dict[str, Any] | None] = mapped_column(JSON, nullable=True)
    submitted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utcnow,
        nullable=False,
    )

    assessment = relationship("Assessment", back_populates="coding_submissions")
    defense_sessions = relationship(
        "CodeDefenseSession",
        back_populates="coding_submission",
        cascade="all, delete-orphan",
    )

