import tempfile
import unittest
import uuid
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from fastapi import HTTPException
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

from app.api.resumes import _merge_skills, parse_resume
from app.core.config import settings
from app.core.database import Base
from app.models.resume import Resume
from app.models.skill import Skill, SkillStatus
from app.models.skill_evidence import SkillEvidence
from app.models.user import User


def _fake_extraction(text: str):
    return SimpleNamespace(
        extraction_status="completed",
        page_count=1,
        character_count=len(text),
        extracted_text=text,
        warnings=[],
    )


class TestSkillMerging(unittest.TestCase):
    def test_deterministic_skills_preserved_and_new_ai_appended(self):
        det = [
            {"name": "Python", "category": "Programming Languages", "status": "UNVERIFIED"}
        ]
        ai = [
            {"name": "python", "category": "Backend Development"},
            {"name": " GraphQL ", "category": "Backend Development"},
        ]
        merged = _merge_skills(det, ai)
        self.assertEqual(
            merged,
            [
                {"name": "Python", "category": "Programming Languages", "status": "UNVERIFIED"},
                {"name": "GraphQL", "category": "Backend Development", "status": "UNVERIFIED"},
            ],
        )

    def test_empty_ai_results_preserve_deterministic(self):
        det = [
            {"name": "React", "category": "Frontend Development", "status": "UNVERIFIED"}
        ]
        self.assertEqual(_merge_skills(det, []), det)

    def test_case_insensitive_dedup_and_category_priority(self):
        det = [
            {"name": "Docker", "category": "Tools", "status": "UNVERIFIED"}
        ]
        ai = [
            {"name": "DOCKER", "category": "Cloud & DevOps"},
            {"name": "docker", "category": "Cloud & DevOps"},
            {"name": "Kubernetes", "category": "Cloud & DevOps"},
        ]
        merged = _merge_skills(det, ai)
        self.assertEqual(len(merged), 2)
        self.assertEqual(merged[0]["category"], "Tools")
        self.assertEqual(merged[1]["name"], "Kubernetes")
        self.assertEqual(merged[1]["category"], "Cloud & DevOps")
        self.assertEqual(merged[1]["status"], "UNVERIFIED")


class TestResumeAIIntegration(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self._orig_storage_dir = settings.resume_storage_dir
        settings.resume_storage_dir = self.temp_dir.name

        self.engine = create_engine("sqlite:///:memory:", future=True)
        Base.metadata.create_all(self.engine)
        self.SessionLocal = sessionmaker(bind=self.engine, autoflush=False, autocommit=False)
        self.db = self.SessionLocal()

        self.user = User(
            id=uuid.uuid4(),
            email="alice@example.com",
            full_name="Alice Dev",
            hashed_password="hashed-password",
        )
        self.other_user = User(
            id=uuid.uuid4(),
            email="bob@example.com",
            full_name="Bob Dev",
            hashed_password="hashed-password",
        )
        self.db.add_all([self.user, self.other_user])
        self.db.commit()

        self.storage_key = f"{self.user.id}/resume.pdf"
        file_path = Path(self.temp_dir.name) / self.storage_key
        file_path.parent.mkdir(parents=True, exist_ok=True)
        file_path.write_bytes(b"%PDF-1.4 fake resume")

        self.resume = Resume(
            id=uuid.uuid4(),
            user_id=self.user.id,
            title="Alice Resume",
            original_filename="alice_resume.pdf",
            storage_key=self.storage_key,
            file_type="pdf",
            file_size_bytes=20,
            sha256_checksum="0" * 64,
            upload_status="uploaded",
        )
        self.db.add(self.resume)
        self.db.commit()

        self.sample_text = (
            "Alice Dev\n"
            "alice@example.com\n"
            "Skills\n"
            "Python, React, PostgreSQL\n"
        )

    def tearDown(self):
        self.db.close()
        self.engine.dispose()
        settings.resume_storage_dir = self._orig_storage_dir
        self.temp_dir.cleanup()

    def test_successful_ai_extraction_merges_and_persists(self):
        ai_result = [
            {"name": "python", "category": "Backend Development"},
            {"name": "GraphQL", "category": "Backend Development"},
        ]
        with (
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch("app.api.resumes.extract_skills_with_ollama", new_callable=AsyncMock, return_value=ai_result),
        ):
            resp = parse_resume(self.resume.id, current_user=self.user, db=self.db)

        skill_names = {s["name"] for s in resp.skills}
        self.assertIn("Python", skill_names)
        self.assertIn("React", skill_names)
        self.assertIn("PostgreSQL", skill_names)
        self.assertIn("GraphQL", skill_names)
        self.assertEqual(resp.resume_id, self.resume.id)
        self.assertEqual(resp.filename, "alice_resume.pdf")

        python_item = next(s for s in resp.skills if s["name"] == "Python")
        self.assertEqual(python_item["category"], "Programming Languages")
        graphql_item = next(s for s in resp.skills if s["name"] == "GraphQL")
        self.assertEqual(graphql_item["category"], "Backend Development")
        self.assertEqual(graphql_item["status"], "UNVERIFIED")

        db_skills = self.db.scalars(select(Skill).where(Skill.user_id == self.user.id)).all()
        self.assertEqual({s.name for s in db_skills}, skill_names)
        for s in db_skills:
            self.assertEqual(s.status, SkillStatus.UNVERIFIED)

        evs = self.db.scalars(select(SkillEvidence)).all()
        self.assertEqual(len(evs), len(db_skills))
        for ev in evs:
            self.assertEqual(ev.evidence_type, "resume_claim")
            self.assertIsNone(ev.assessment_id)

    def test_ollama_disabled_or_failure_falls_back_to_deterministic(self):
        for side_effect in (None, TimeoutError("timed out"), RuntimeError("boom")):
            kwargs = {"return_value": []} if side_effect is None else {"side_effect": side_effect}
            with (
                patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
                patch("app.api.resumes.extract_skills_with_ollama", new_callable=AsyncMock, **kwargs),
            ):
                resp = parse_resume(self.resume.id, current_user=self.user, db=self.db)
            names = {s["name"] for s in resp.skills}
            self.assertEqual(names, {"Python", "React", "PostgreSQL"})

    def test_verified_and_partially_verified_skills_not_downgraded(self):
        self.db.add(
            Skill(
                user_id=self.user.id,
                name="Python",
                category="Programming Languages",
                status=SkillStatus.VERIFIED,
            )
        )
        self.db.add(
            Skill(
                user_id=self.user.id,
                name="GraphQL",
                category="Backend Development",
                status=SkillStatus.PARTIALLY_VERIFIED,
            )
        )
        self.db.commit()

        ai_result = [
            {"name": "Python", "category": "Backend Development"},
            {"name": "GraphQL", "category": "Backend Development"},
        ]
        with (
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch("app.api.resumes.extract_skills_with_ollama", new_callable=AsyncMock, return_value=ai_result),
        ):
            parse_resume(self.resume.id, current_user=self.user, db=self.db)

        py_skill = self.db.scalar(
            select(Skill).where(Skill.user_id == self.user.id, Skill.name == "Python")
        )
        gql_skill = self.db.scalar(
            select(Skill).where(Skill.user_id == self.user.id, Skill.name == "GraphQL")
        )
        self.assertEqual(py_skill.status, SkillStatus.VERIFIED)
        self.assertEqual(gql_skill.status, SkillStatus.PARTIALLY_VERIFIED)

    def test_repeated_parsing_is_idempotent(self):
        ai_result = [{"name": "GraphQL", "category": "Backend Development"}]
        with (
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch("app.api.resumes.extract_skills_with_ollama", new_callable=AsyncMock, return_value=ai_result),
        ):
            parse_resume(self.resume.id, current_user=self.user, db=self.db)
            parse_resume(self.resume.id, current_user=self.user, db=self.db)

        skills = self.db.scalars(select(Skill).where(Skill.user_id == self.user.id)).all()
        evs = self.db.scalars(select(SkillEvidence)).all()
        self.assertEqual(len(skills), 4)
        self.assertEqual(len(evs), 4)

    def test_cross_user_access_returns_404(self):
        with self.assertRaises(HTTPException) as ctx:
            parse_resume(self.resume.id, current_user=self.other_user, db=self.db)
        self.assertEqual(ctx.exception.status_code, 404)

    def test_commit_failure_rolls_back_transaction(self):
        with (
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch(
                "app.api.resumes.extract_skills_with_ollama",
                new_callable=AsyncMock,
                return_value=[{"name": "GraphQL", "category": "Backend Development"}],
            ),
            patch.object(self.db, "commit", side_effect=RuntimeError("DB commit failed")),
        ):
            with self.assertRaises(HTTPException) as ctx:
                parse_resume(self.resume.id, current_user=self.user, db=self.db)
            self.assertEqual(ctx.exception.status_code, 500)

        self.assertEqual(self.db.scalars(select(Skill)).all(), [])
        self.assertEqual(self.db.scalars(select(SkillEvidence)).all(), [])

    def test_rollback_called_before_ai_inference(self):
        events: list[str] = []
        orig_rollback = self.db.rollback

        def tracked_rollback():
            events.append("rollback")
            return orig_rollback()

        async def tracked_ai(_text: str):
            events.append("ai")
            return []

        with (
            patch.object(self.db, "rollback", side_effect=tracked_rollback),
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch("app.api.resumes.extract_skills_with_ollama", side_effect=tracked_ai),
        ):
            parse_resume(self.resume.id, current_user=self.user, db=self.db)

        self.assertIn("rollback", events)
        self.assertIn("ai", events)
        self.assertLess(events.index("rollback"), events.index("ai"))

    def test_deleted_resume_during_ai_returns_404(self):
        resume_id = self.resume.id

        async def delete_during_ai(_text: str):
            target = self.db.get(Resume, resume_id)
            if target is not None:
                self.db.delete(target)
                self.db.commit()
            return [{"name": "GraphQL", "category": "Backend Development"}]

        with (
            patch("app.api.resumes.extract_resume_text", return_value=_fake_extraction(self.sample_text)),
            patch("app.api.resumes.extract_skills_with_ollama", side_effect=delete_during_ai),
        ):
            with self.assertRaises(HTTPException) as ctx:
                parse_resume(resume_id, current_user=self.user, db=self.db)
            self.assertEqual(ctx.exception.status_code, 404)


if __name__ == "__main__":
    unittest.main()

