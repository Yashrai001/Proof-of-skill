import unittest
import uuid
from fastapi import HTTPException
from pydantic import ValidationError
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.auth import delete_me, login, update_me
from app.core.database import Base
from app.core.security import hash_password
from app.models.resume import Resume
from app.models.skill import Skill, SkillStatus
from app.models.user import User
from app.schemas.auth import LoginRequest, UpdateProfileRequest


class TestProfileAPI(unittest.TestCase):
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
            full_name="Alice Old",
            hashed_password=hash_password("Password123!"),
        )
        self.user_b = User(
            id=uuid.uuid4(),
            email="bob@example.com",
            full_name="Bob Keep",
            hashed_password=hash_password("Password123!"),
        )
        self.db.add_all([self.user_a, self.user_b])
        self.db.flush()

        self.db.add(
            Resume(
                user_id=self.user_a.id,
                title="Alice Resume",
                original_filename="alice.pdf",
                upload_status="uploaded",
            )
        )
        self.db.add(
            Skill(
                user_id=self.user_a.id,
                name="Python",
                category="Programming Languages",
                status=SkillStatus.UNVERIFIED,
            )
        )
        self.db.commit()

    def tearDown(self):
        self.db.close()
        self.engine.dispose()

    def test_update_profile_success_and_isolation(self):
        req = UpdateProfileRequest(full_name="  Alice Updated  ")
        updated = update_me(req, current_user=self.user_a, db=self.db)
        self.assertEqual(updated.full_name, "Alice Updated")

        bob = self.db.get(User, self.user_b.id)
        self.assertEqual(bob.full_name, "Bob Keep")

    def test_update_profile_validation_and_protected_fields(self):
        with self.assertRaises(ValidationError):
            UpdateProfileRequest(full_name="")
        with self.assertRaises(ValidationError):
            UpdateProfileRequest(full_name="   \t  ")
        with self.assertRaises(ValidationError):
            UpdateProfileRequest(full_name="Alice", is_verified=True)
        with self.assertRaises(ValidationError):
            UpdateProfileRequest(full_name="Alice", email="hacked@example.com")

    def test_delete_account_cascades_and_blocks_login(self):
        user_a_id = self.user_a.id
        resp = delete_me(current_user=self.user_a, db=self.db)
        self.assertEqual(resp.status_code, 204)

        self.assertIsNone(self.db.get(User, user_a_id))
        self.assertEqual(
            self.db.scalars(select(Resume).where(Resume.user_id == user_a_id)).all(), []
        )
        self.assertEqual(
            self.db.scalars(select(Skill).where(Skill.user_id == user_a_id)).all(), []
        )
        # Other user unaffected
        self.assertIsNotNone(self.db.get(User, self.user_b.id))

        # Deleted user can no longer authenticate
        with self.assertRaises(HTTPException) as ctx:
            login(
                LoginRequest(email="alice@example.com", password="Password123!"),
                db=self.db,
            )
        self.assertEqual(ctx.exception.status_code, 401)


if __name__ == "__main__":
    unittest.main()

