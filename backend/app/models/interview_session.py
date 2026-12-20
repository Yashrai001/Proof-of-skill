import uuid
from datetime import datetime
from typing import Any
from sqlalchemy import DateTime, ForeignKey, JSON, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import UUIDPrimaryKeyMixin


class InterviewSession(Base, UUIDPrimaryKeyMixin):
    __tablename__ = "interview_sessions"

    assessment_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("assessments.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    interview_type: Mapped[str] = mapped_column(String(50), default="text", nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="pending", nullable=False)
    questions_data: Mapped[list[dict[str, Any]] | None] = mapped_column(JSON, nullable=True)
    answers_data: Mapped[list[dict[str, Any]] | None] = mapped_column(JSON, nullable=True)
    evaluation_result: Mapped[dict[str, Any] | None] = mapped_column(JSON, nullable=True)
    started_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    assessment = relationship("Assessment", back_populates="interview_sessions")

