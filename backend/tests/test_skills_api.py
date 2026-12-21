import unittest
import uuid
from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.skills import get_skill_detail, get_skill_graph, list_skills
from app.core.database import Base
from app.main import app
from app.models.skill import Skill, SkillStatus
from app.models.skill_evidence import SkillEvidence
from app.models.user import User


class TestSkillsAPI(unittest.TestCase):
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

    def tearDown(self):
        self.db.close()
        self.engine.dispose()

    def _seed_all_statuses_for_user_a(self) -> dict[SkillStatus, Skill]:
        specs = [
            ("Python", "Programming Languages", SkillStatus.VERIFIED),
            ("FastAPI", "Backend Development", SkillStatus.PARTIALLY_VERIFIED),
            ("Docker", "Cloud & DevOps", SkillStatus.UNVERIFIED),
            ("System Design", "Architecture", SkillStatus.SELF_REPORTED),
            ("Redis", "Databases", SkillStatus.MISSING),
        ]
        created: dict[SkillStatus, Skill] = {}
        for name, cat, st in specs:
            skill = Skill(user_id=self.user_a.id, name=name, category=cat, status=st)
            self.db.add(skill)
            self.db.flush()
            created[st] = skill

        self.db.add_all(
            [
                SkillEvidence(
                    skill_id=created[SkillStatus.VERIFIED].id,
                    evidence_type="resume_claim",
                    evidence_reference="res-1",
                    description="Resume claim",
                ),
                SkillEvidence(
                    skill_id=created[SkillStatus.VERIFIED].id,
                    evidence_type="coding_arena",
                    evidence_reference="sub-1",
                    description="Passed all tests",
                ),
                SkillEvidence(
                    skill_id=created[SkillStatus.PARTIALLY_VERIFIED].id,
                    evidence_type="resume_claim",
                    evidence_reference="res-1",
                    description="Resume claim",
                ),
            ]
        )
        # Seed a skill for user_b to verify ownership isolation
        self.db.add(
            Skill(
                user_id=self.user_b.id,
                name="Rust",
                category="Programming Languages",
                status=SkillStatus.VERIFIED,
            )
        )
        self.db.commit()
        return created

    def test_empty_skill_list_and_empty_graph(self):
        res_list = list_skills(
            status_filter=None, category=None, limit=50, offset=0,
            current_user=self.user_a, db=self.db,
        )
        self.assertEqual(res_list.total, 0)
        self.assertEqual(res_list.items, [])

        res_graph = get_skill_graph(current_user=self.user_a, db=self.db)
        self.assertEqual(res_graph.nodes, [])
        self.assertEqual(res_graph.edges, [])

    def test_list_skills_filters_and_evidence_counts(self):
        self._seed_all_statuses_for_user_a()

        res = list_skills(
            status_filter=None, category=None, limit=50, offset=0,
            current_user=self.user_a, db=self.db,
        )
        self.assertEqual(res.total, 5)
        names = [item.name for item in res.items]
        self.assertNotIn("Rust", names)
        py = next(item for item in res.items if item.name == "Python")
        self.assertEqual(py.evidence_count, 2)

        res_status = list_skills(
            status_filter=SkillStatus.VERIFIED, category=None, limit=50, offset=0,
            current_user=self.user_a, db=self.db,
        )
        self.assertEqual(len(res_status.items), 1)
        self.assertEqual(res_status.items[0].name, "Python")

        res_cat = list_skills(
            status_filter=None, category="databases", limit=50, offset=0,
            current_user=self.user_a, db=self.db,
        )
        self.assertEqual(len(res_cat.items), 1)
        self.assertEqual(res_cat.items[0].name, "Redis")

    def test_get_skill_detail_and_evidence(self):
        created = self._seed_all_statuses_for_user_a()
        py_id = created[SkillStatus.VERIFIED].id
        res = get_skill_detail(skill_id=py_id, current_user=self.user_a, db=self.db)
        self.assertEqual(res.name, "Python")
        self.assertEqual(res.status, SkillStatus.VERIFIED)
        self.assertEqual(res.evidence_count, 2)
        self.assertEqual(len(res.evidence), 2)

    def test_missing_and_cross_user_skill_returns_404(self):
        created = self._seed_all_statuses_for_user_a()
        with self.assertRaises(HTTPException) as ctx1:
            get_skill_detail(skill_id=uuid.uuid4(), current_user=self.user_a, db=self.db)
        self.assertEqual(ctx1.exception.status_code, 404)

        py_id = created[SkillStatus.VERIFIED].id
        with self.assertRaises(HTTPException) as ctx2:
            get_skill_detail(skill_id=py_id, current_user=self.user_b, db=self.db)
        self.assertEqual(ctx2.exception.status_code, 404)

    def test_graph_all_five_statuses_and_no_fabricated_edges(self):
        self._seed_all_statuses_for_user_a()
        res = get_skill_graph(current_user=self.user_a, db=self.db)
        self.assertEqual(len(res.nodes), 5)
        self.assertEqual(res.edges, [])

        labels = {n.data.status for n in res.nodes}
        self.assertEqual(
            labels,
            {"Verified", "Partially Verified", "Unverified", "Self-Reported", "Missing"},
        )
        for node in res.nodes:
            self.assertEqual(node.type, "skillNode")
            self.assertEqual(node.data.score, 0)

    def test_routes_registered_with_graph_before_skill_id(self):
        from app.api.skills import router as skills_router

        router_paths = [r.path for r in skills_router.routes if hasattr(r, "path")]
        self.assertIn("/skills", router_paths)
        self.assertIn("/skills/graph", router_paths)
        self.assertIn("/skills/{skill_id}", router_paths)
        self.assertLess(
            router_paths.index("/skills/graph"),
            router_paths.index("/skills/{skill_id}"),
        )


if __name__ == "__main__":
    unittest.main()
