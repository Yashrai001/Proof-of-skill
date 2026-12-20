import uuid
from datetime import datetime
from sqlalchemy import DateTime, Float, ForeignKey, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import UUIDPrimaryKeyMixin, utcnow


class Assessment(Base, UUIDPrimaryKeyMixin):
    __tablename__ = "assessments"

    user_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
    )
    assessment_type: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="pending", nullable=False)
    score: Mapped[float | None] = mapped_column(Float, nullable=True)
    started_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utcnow,
        nullable=False,
    )

    user = relationship("User", back_populates="assessments")
    evidence = relationship("SkillEvidence", back_populates="assessment")
    coding_submissions = relationship(
        "CodingSubmission",
        back_populates="assessment",
        cascade="all, delete-orphan",
    )
    interview_sessions = relationship(
        "InterviewSession",
        back_populates="assessment",
        cascade="all, delete-orphan",
    )
    code_defense_sessions = relationship(
        "CodeDefenseSession",
        back_populates="assessment",
        cascade="all, delete-orphan",
    )
    reports = relationship(
        "AssessmentReport",
        back_populates="assessment",
        cascade="all, delete-orphan",
    )

