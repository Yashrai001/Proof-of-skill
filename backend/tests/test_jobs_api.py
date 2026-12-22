import unittest
import uuid
from unittest.mock import AsyncMock, patch

from pydantic import ValidationError
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.jobs import analyze_job
from app.core.database import Base
from app.models.skill import Skill, SkillStatus
from app.models.skill_evidence import SkillEvidence
from app.models.user import User
from app.schemas.job import JobAnalyzeRequest
from app.services.job_analyzer import (
    analyze_job_gap,
    extract_deterministic_job_skills,
    merge_job_skills,
    normalize_skill_name,
)


class TestJobSchemasAndMatching(unittest.TestCase):
    def test_request_validation(self):
        req = JobAnalyzeRequest(
            title="Backend Intern",
            company="Acme",
            description="Looking for Python and PostgreSQL skills for backend APIs.",
        )
        self.assertEqual(req.title, "Backend Intern")

        with self.assertRaises(ValidationError):
            JobAnalyzeRequest(description="short")
        with self.assertRaises(ValidationError):
            JobAnalyzeRequest(description="   " * 20)
        with self.assertRaises(ValidationError):
            JobAnalyzeRequest(description="a" * 12_001)
        with self.assertRaises(ValidationError):
            JobAnalyzeRequest()

    def test_aliases_and_critical_distinctions(self):
        self.assertEqual(normalize_skill_name("Postgres"), "postgresql")
        self.assertEqual(normalize_skill_name(" JS "), "javascript")
        self.assertEqual(normalize_skill_name("REST API"), "rest apis")
        self.assertNotEqual(normalize_skill_name("Java"), normalize_skill_name("JavaScript"))
        self.assertNotEqual(normalize_skill_name("C"), normalize_skill_name("C++"))
        self.assertNotEqual(normalize_skill_name("React"), normalize_skill_name("React Native"))
        self.assertNotEqual(normalize_skill_name("Python"), normalize_skill_name("PyTorch"))

    def test_merge_dedup_and_deterministic_category_priority(self):
        det = [{"name": "Python", "category": "Programming Languages"}]
        ai = [
            {"name": "python", "category": "Backend Development"},
            {"name": "GraphQL", "category": "Backend Development"},
        ]
        merged, ai_used = merge_job_skills(det, ai)
        self.assertTrue(ai_used)
        self.assertEqual(len(merged), 2)
        self.assertEqual(merged[0]["category"], "Programming Languages")
        self.assertEqual(merged[1]["name"], "GraphQL")

    def test_empty_required_skills_score_zero(self):
        res = analyze_job_gap(required_skills=[], user_skills=[])
        self.assertEqual(res["score"], 0)
        self.assertEqual(res["counts"]["total_required"], 0)
        self.assertEqual(res["counts"]["matched"], 0)
        self.assertIn("No technical skill requirements", res["summary"])


class TestJobsAPI(unittest.TestCase):
    def setUp(self):
        self.engine = create_engine(
            "sqlite://",
            connect_args={"check_same_thread": False},
            poolclass=StaticPool,
        )
        Base.metadata.create_all(self.engine)
        self.SessionLocal = sessionmaker(bind=self.engine, autoflush=False, autocommit=False)
        self.db = self.SessionLocal()

        self.user_a = User(
            id=uuid.uuid4(),
            email="alice@example.com",
            full_name="Alice",
            hashed_password="hashed-password",
        )
        self.user_b = User(
            id=uuid.uuid4(),
            email="bob@example.com",
            full_name="Bob",
            hashed_password="hashed-password",
        )
        self.db.add_all([self.user_a, self.user_b])
        self.db.add_all(
            [
                Skill(user_id=self.user_a.id, name="Python", category="Programming Languages", status=SkillStatus.VERIFIED),
                Skill(user_id=self.user_a.id, name="PostgreSQL", category="Databases", status=SkillStatus.PARTIALLY_VERIFIED),
                Skill(user_id=self.user_a.id, name="Docker", category="Tools", status=SkillStatus.UNVERIFIED),
                Skill(user_id=self.user_a.id, name="Git", category="Tools", status=SkillStatus.SELF_REPORTED),
                # user_b owns Kubernetes — must NOT leak into user_a's analysis
                Skill(user_id=self.user_b.id, name="Kubernetes", category="Tools", status=SkillStatus.VERIFIED),
            ]
        )
        self.db.commit()

    def tearDown(self):
        self.db.close()
        self.engine.dispose()

    def test_weighted_score_buckets_isolation_and_read_only(self):
        req = JobAnalyzeRequest(
            title="Backend Intern",
            company="Stripe",
            description="Looking for Python, PostgreSQL, Docker, Git, and Kubernetes experience.",
        )
        with patch("app.api.jobs.extract_skills_with_ollama", new_callable=AsyncMock, return_value=[]):
            resp = analyze_job(req, current_user=self.user_a, db=self.db)

        # (1.00 + 0.50 + 0.15 + 0.15 + 0.00) / 5 * 100 = 36
        self.assertEqual(resp.score, 36)
        self.assertFalse(resp.ai_used)
        self.assertEqual(resp.counts.verified, 1)
        self.assertEqual(resp.counts.partially_verified, 1)
        self.assertEqual(resp.counts.partial, 1)
        self.assertEqual(resp.counts.unverified, 1)
        self.assertEqual(resp.counts.self_reported, 1)
        self.assertEqual(resp.counts.missing, 1)
        self.assertEqual(resp.counts.matched, 4)
        self.assertEqual(resp.counts.total_required, 5)
        self.assertEqual([s.name for s in resp.missing], ["Kubernetes"])

        # Read-only: zero SkillEvidence created and stored statuses untouched
        self.assertEqual(self.db.scalars(select(SkillEvidence)).all(), [])
        py = self.db.scalar(
            select(Skill).where(Skill.user_id == self.user_a.id, Skill.name == "Python")
        )
        self.assertEqual(py.status, SkillStatus.VERIFIED)

    def test_ai_extraction_and_failure_fallback(self):
        req = JobAnalyzeRequest(
            title="Backend Engineer",
            company="Acme",
            description="Must know Python and modern backend API design patterns.",
        )
        ai_skills = [{"name": "GraphQL", "category": "Backend Development"}]
        with patch("app.api.jobs.extract_skills_with_ollama", new_callable=AsyncMock, return_value=ai_skills):
            resp = analyze_job(req, current_user=self.user_a, db=self.db)
        self.assertTrue(resp.ai_used)
        self.assertIn("GraphQL", [s.name for s in resp.missing])

        with patch("app.api.jobs.extract_skills_with_ollama", new_callable=AsyncMock, side_effect=RuntimeError("boom")):
            fb = analyze_job(req, current_user=self.user_a, db=self.db)
        self.assertFalse(fb.ai_used)
        self.assertEqual([s.name for s in fb.verified], ["Python"])


if __name__ == "__main__":
    unittest.main()
