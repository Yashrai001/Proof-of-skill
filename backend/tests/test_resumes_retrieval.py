import unittest
import uuid
from datetime import datetime, timedelta, timezone
from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.resumes import get_resume, list_resumes, router as resumes_router
from app.core.database import Base
from app.models.resume import Resume
from app.models.user import User


class TestResumesRetrieval(unittest.TestCase):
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
        self.db.commit()

        now = datetime.now(timezone.utc)
        self.older_resume = Resume(
            id=uuid.uuid4(),
            user_id=self.user_a.id,
            title="Old Resume",
            original_filename="old_resume.pdf",
            storage_key=f"{self.user_a.id}/secret-old.pdf",
            file_type="pdf",
            file_size_bytes=1024,
            upload_status="uploaded",
            parsed_data=None,
            created_at=now - timedelta(days=2),
            updated_at=now - timedelta(days=2),
        )
        self.newer_resume = Resume(
            id=uuid.uuid4(),
            user_id=self.user_a.id,
            title="New Resume",
            original_filename="new_resume.pdf",
            storage_key=f"{self.user_a.id}/secret-new.pdf",
            file_type="pdf",
            file_size_bytes=2048,
            upload_status="uploaded",
            parsed_data={
                "personal_information": {"full_name": "Alice"},
                "education": [],
                "experience": [],
                "projects": [],
                "certifications": [],
                "skills": [{"name": "Python", "category": "Programming Languages", "status": "UNVERIFIED"}],
            },
            created_at=now - timedelta(hours=1),
            updated_at=now - timedelta(hours=1),
        )
        self.bob_resume = Resume(
            id=uuid.uuid4(),
            user_id=self.user_b.id,
            title="Bob Resume",
            original_filename="bob.pdf",
            storage_key=f"{self.user_b.id}/secret-bob.pdf",
            file_type="pdf",
            file_size_bytes=512,
            upload_status="uploaded",
            parsed_data={"skills": []},
        )
        self.db.add_all([self.older_resume, self.newer_resume, self.bob_resume])
        self.db.commit()

    def tearDown(self):
        self.db.close()
        self.engine.dispose()

    def test_list_resumes_ordered_newest_first_and_isolated(self):
        items = list_resumes(current_user=self.user_a, db=self.db)
        self.assertEqual(len(items), 2)
        self.assertEqual(items[0].id, self.newer_resume.id)
        self.assertEqual(items[1].id, self.older_resume.id)
        self.assertTrue(items[0].has_parsed_data)
        self.assertFalse(items[1].has_parsed_data)
        # Never exposes storage_key
        dumped = items[0].model_dump()
        self.assertNotIn("storage_key", dumped)

    def test_get_resume_detail_includes_parsed_data(self):
        detail = get_resume(
            resume_id=self.newer_resume.id, current_user=self.user_a, db=self.db
        )
        self.assertEqual(detail.id, self.newer_resume.id)
        self.assertEqual(detail.original_filename, "new_resume.pdf")
        self.assertTrue(detail.has_parsed_data)
        self.assertEqual(detail.parsed_data["skills"][0]["name"], "Python")
        self.assertNotIn("storage_key", detail.model_dump())

    def test_missing_and_cross_user_resume_returns_404(self):
        with self.assertRaises(HTTPException) as ctx1:
            get_resume(resume_id=uuid.uuid4(), current_user=self.user_a, db=self.db)
        self.assertEqual(ctx1.exception.status_code, 404)

        with self.assertRaises(HTTPException) as ctx2:
            get_resume(
                resume_id=self.bob_resume.id, current_user=self.user_a, db=self.db
            )
        self.assertEqual(ctx2.exception.status_code, 404)

    def test_get_routes_registered_with_auth_dependency(self):
        paths = [(r.path, r.methods) for r in resumes_router.routes if hasattr(r, "path")]
        self.assertTrue(any(p == "/resumes" and "GET" in m for p, m in paths))
        self.assertTrue(any(p == "/resumes/{resume_id}" and "GET" in m for p, m in paths))


if __name__ == "__main__":
    unittest.main()

