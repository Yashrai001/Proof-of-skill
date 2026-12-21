import unittest
from pydantic import ValidationError

from app.schemas.ai import AISkillExtractionResult, ExtractedSkillItem


class TestAISchemas(unittest.TestCase):
    def test_valid_skill_item(self):
        item = ExtractedSkillItem(name="Python", category="Programming Languages")
        self.assertEqual(item.name, "Python")
        self.assertEqual(item.category, "Programming Languages")

    def test_valid_extraction_result(self):
        result = AISkillExtractionResult(
            skills=[
                {"name": "FastAPI", "category": "Backend Development"},
                {"name": "PostgreSQL", "category": "Databases"},
            ]
        )
        self.assertEqual(len(result.skills), 2)

    def test_empty_skills_list_is_valid(self):
        result = AISkillExtractionResult(skills=[])
        self.assertEqual(result.skills, [])

    def test_whitespace_normalization(self):
        item = ExtractedSkillItem(name="  React  ", category="Frontend Development")
        self.assertEqual(item.name, "React")

    def test_empty_skill_name_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name="", category="Programming Languages")

    def test_whitespace_only_skill_name_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name="   \t  ", category="Programming Languages")

    def test_skill_name_over_60_chars_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name="a" * 61, category="Other Technical Skills")

    def test_invalid_category_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name="Docker", category="Magic Category")

    def test_unexpected_fields_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(
                name="Python",
                category="Programming Languages",
                status="VERIFIED",
            )
        with self.assertRaises(ValidationError):
            AISkillExtractionResult(skills=[], extra_key="nope")

    def test_missing_required_fields_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name="Python")
        with self.assertRaises(ValidationError):
            AISkillExtractionResult()

    def test_more_than_100_skills_rejected(self):
        many = [
            {"name": f"Skill{i}", "category": "Other Technical Skills"}
            for i in range(101)
        ]
        with self.assertRaises(ValidationError):
            AISkillExtractionResult(skills=many)

    def test_invalid_field_types_rejected(self):
        with self.assertRaises(ValidationError):
            ExtractedSkillItem(name=123, category="Programming Languages")
        with self.assertRaises(ValidationError):
            AISkillExtractionResult(skills="not-a-list")


if __name__ == "__main__":
    unittest.main()

