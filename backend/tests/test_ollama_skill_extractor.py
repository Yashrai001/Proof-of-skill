import json
import unittest
import urllib.error
from unittest.mock import AsyncMock, MagicMock, patch

from app.core.config import settings
from app.schemas.ai import AISkillExtractionResult
from app.services.ollama_skill_extractor import (
    MAX_RESUME_TEXT_CHARS,
    extract_skills_with_ollama,
)


def _make_mock_http_response(body_bytes: bytes, status: int = 200) -> MagicMock:
    resp = MagicMock()
    resp.status = status
    resp.read.return_value = body_bytes
    resp.__enter__.return_value = resp
    return resp


def _make_ollama_chat_bytes(content: str) -> bytes:
    return json.dumps({"message": {"role": "assistant", "content": content}}).encode("utf-8")


class TestOllamaSkillExtractor(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self._orig_enabled = settings.ollama_enabled
        self._orig_base_url = settings.ollama_base_url
        self._orig_model = settings.ollama_model
        self._orig_timeout = settings.ollama_timeout_seconds
        self._orig_inference_timeout = settings.ollama_inference_timeout_seconds

        settings.ollama_enabled = True
        settings.ollama_base_url = "http://localhost:11434"
        settings.ollama_model = "qwen2.5:3b"
        settings.ollama_inference_timeout_seconds = 60.0

    def tearDown(self):
        settings.ollama_enabled = self._orig_enabled
        settings.ollama_base_url = self._orig_base_url
        settings.ollama_model = self._orig_model
        settings.ollama_timeout_seconds = self._orig_timeout
        settings.ollama_inference_timeout_seconds = self._orig_inference_timeout

    # ------------------------------------------------------------------
    # Input validation tests
    # ------------------------------------------------------------------
    async def test_valid_resume_text_proceeds_to_availability_check(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=False,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            result = await extract_skills_with_ollama("Python developer with React experience")
            self.assertEqual(result, [])
            mock_avail.assert_awaited_once()
            mock_open.assert_not_called()

    async def test_empty_string_returns_empty_without_calls(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            result = await extract_skills_with_ollama("")
            self.assertEqual(result, [])
            mock_avail.assert_not_awaited()
            mock_open.assert_not_called()

    async def test_whitespace_only_string_returns_empty_without_calls(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            result = await extract_skills_with_ollama("   \n\t  ")
            self.assertEqual(result, [])
            mock_avail.assert_not_awaited()
            mock_open.assert_not_called()

    async def test_input_exceeding_max_chars_returns_empty_without_calls(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            result = await extract_skills_with_ollama("a" * (MAX_RESUME_TEXT_CHARS + 1))
            self.assertEqual(result, [])
            mock_avail.assert_not_awaited()
            mock_open.assert_not_called()

    async def test_exactly_max_chars_is_accepted(self):
        inner = json.dumps(
            {"skills": [{"name": "Python", "category": "Programming Languages"}]}
        )
        mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(inner))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ) as mock_avail,
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            result = await extract_skills_with_ollama("x" * MAX_RESUME_TEXT_CHARS)
            mock_avail.assert_awaited_once()
            self.assertEqual(
                result, [{"name": "Python", "category": "Programming Languages"}]
            )

    async def test_non_string_input_returns_empty_without_calls(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            for bad in (None, 123, ["Python"], {"text": "Python"}):
                result = await extract_skills_with_ollama(bad)
                self.assertEqual(result, [])
            mock_avail.assert_not_awaited()
            mock_open.assert_not_called()

    # ------------------------------------------------------------------
    # Availability check tests
    # ------------------------------------------------------------------
    async def test_ollama_available_proceeds_to_inference(self):
        inner = json.dumps(
            {"skills": [{"name": "React", "category": "Frontend Development"}]}
        )
        mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(inner))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ) as mock_avail,
            patch("urllib.request.urlopen", return_value=mock_resp) as mock_open,
        ):
            result = await extract_skills_with_ollama("Built UI with React")
            mock_avail.assert_awaited_once()
            mock_open.assert_called_once()
            self.assertEqual(
                result, [{"name": "React", "category": "Frontend Development"}]
            )

    async def test_ollama_unavailable_returns_empty_without_http_call(self):
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=False,
            ) as mock_avail,
            patch("urllib.request.urlopen") as mock_open,
        ):
            result = await extract_skills_with_ollama("Python and SQL")
            mock_avail.assert_awaited_once()
            mock_open.assert_not_called()
            self.assertEqual(result, [])

    async def test_ollama_disabled_returns_empty_without_http_call(self):
        settings.ollama_enabled = False
        with patch("urllib.request.urlopen") as mock_open:
            result = await extract_skills_with_ollama("Python and SQL")
            mock_open.assert_not_called()
            self.assertEqual(result, [])

    # ------------------------------------------------------------------
    # Successful extraction & request format tests
    # ------------------------------------------------------------------
    async def test_successful_extraction_and_request_payload(self):
        inner = json.dumps(
            {
                "skills": [
                    {"name": "Python", "category": "Programming Languages"},
                    {"name": "JavaScript", "category": "Programming Languages"},
                    {"name": "React", "category": "Frontend Development"},
                    {"name": "PostgreSQL", "category": "Databases"},
                ]
            }
        )
        mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(inner))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch("urllib.request.urlopen", return_value=mock_resp) as mock_open,
        ):
            result = await extract_skills_with_ollama(
                "Experienced with Python, JavaScript, React, and PostgreSQL."
            )

        self.assertEqual(
            result,
            [
                {"name": "Python", "category": "Programming Languages"},
                {"name": "JavaScript", "category": "Programming Languages"},
                {"name": "React", "category": "Frontend Development"},
                {"name": "PostgreSQL", "category": "Databases"},
            ],
        )
        for item in result:
            self.assertEqual(set(item.keys()), {"name", "category"})

        req, = mock_open.call_args[0]
        timeout = mock_open.call_args[1]["timeout"]
        self.assertEqual(req.full_url, "http://localhost:11434/api/chat")
        self.assertEqual(req.get_method(), "POST")
        self.assertEqual(timeout, 60.0)

        payload = json.loads(req.data.decode("utf-8"))
        self.assertEqual(payload["model"], "qwen2.5:3b")
        self.assertIs(payload["stream"], False)
        self.assertEqual(payload["format"], AISkillExtractionResult.model_json_schema())
        self.assertEqual(payload["options"], {"temperature": 0})
        self.assertEqual(len(payload["messages"]), 2)
        self.assertEqual(payload["messages"][0]["role"], "system")
        self.assertEqual(payload["messages"][1]["role"], "user")
        self.assertIn("<resume_text>", payload["messages"][1]["content"])
        self.assertIn("</resume_text>", payload["messages"][1]["content"])

    async def test_uses_asyncio_to_thread_for_blocking_http(self):
        inner = json.dumps(
            {"skills": [{"name": "Docker", "category": "Cloud & DevOps"}]}
        )
        mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(inner))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch(
                "app.services.ollama_skill_extractor.asyncio.to_thread",
                new_callable=AsyncMock,
                return_value=inner,
            ) as mock_to_thread,
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            result = await extract_skills_with_ollama("Docker containers")
            mock_to_thread.assert_awaited_once()
            self.assertEqual(
                result, [{"name": "Docker", "category": "Cloud & DevOps"}]
            )

    # ------------------------------------------------------------------
    # Deduplication tests
    # ------------------------------------------------------------------
    async def test_deduplication_preserves_first_valid_and_normalizes_whitespace(self):
        inner = json.dumps(
            {
                "skills": [
                    {"name": "Python", "category": "Programming Languages"},
                    {"name": " python ", "category": "Backend Development"},
                    {"name": "Python", "category": "Programming Languages"},
                    {"name": "React", "category": "Frontend Development"},
                    {"name": "PostgreSQL", "category": "Databases"},
                ]
            }
        )
        mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(inner))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            result = await extract_skills_with_ollama("Python React PostgreSQL")

        self.assertEqual(
            result,
            [
                {"name": "Python", "category": "Programming Languages"},
                {"name": "React", "category": "Frontend Development"},
                {"name": "PostgreSQL", "category": "Databases"},
            ],
        )

    # ------------------------------------------------------------------
    # Invalid response tests
    # ------------------------------------------------------------------
    async def test_invalid_outer_http_json_returns_empty(self):
        mock_resp = _make_mock_http_response(b"{not valid json")
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            self.assertEqual(await extract_skills_with_ollama("Python"), [])

    async def test_missing_assistant_message_returns_empty(self):
        mock_resp = _make_mock_http_response(json.dumps({"done": True}).encode("utf-8"))
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            self.assertEqual(await extract_skills_with_ollama("Python"), [])

    async def test_missing_assistant_content_returns_empty(self):
        mock_resp = _make_mock_http_response(
            json.dumps({"message": {"role": "assistant"}}).encode("utf-8")
        )
        with (
            patch(
                "app.services.ollama_skill_extractor.check_ollama_availability",
                new_callable=AsyncMock,
                return_value=True,
            ),
            patch("urllib.request.urlopen", return_value=mock_resp),
        ):
            self.assertEqual(await extract_skills_with_ollama("Python"), [])

    async def test_invalid_inner_responses_return_empty(self):
        invalid_contents = [
            "{malformed json",
            json.dumps({"skills": [{"name": "Docker", "category": "Invalid Category"}]}),
            json.dumps({"skills": [{"name": "", "category": "Programming Languages"}]}),
            json.dumps(
                {"skills": [{"name": "x" * 61, "category": "Other Technical Skills"}]}
            ),
            json.dumps(
                {
                    "skills": [
                        {
                            "name": "Python",
                            "category": "Programming Languages",
                            "status": "VERIFIED",
                        }
                    ]
                }
            ),
            json.dumps({"wrong_key": []}),
            json.dumps(
                {
                    "skills": [
                        {"name": f"Skill{i}", "category": "Other Technical Skills"}
                        for i in range(101)
                    ]
                }
            ),
            json.dumps(["not", "an", "object"]),
        ]
        for content in invalid_contents:
            mock_resp = _make_mock_http_response(_make_ollama_chat_bytes(content))
            with (
                patch(
                    "app.services.ollama_skill_extractor.check_ollama_availability",
                    new_callable=AsyncMock,
                    return_value=True,
                ),
                patch("urllib.request.urlopen", return_value=mock_resp),
            ):
                result = await extract_skills_with_ollama("Python resume text")
                self.assertEqual(result, [])

    # ------------------------------------------------------------------
    # Network and timeout error tests
    # ------------------------------------------------------------------
    async def test_network_and_http_errors_return_empty(self):
        errors = [
            ConnectionRefusedError("Connection refused"),
            urllib.error.URLError("Name or service not known"),
            urllib.error.HTTPError(
                "http://localhost:11434/api/chat", 500, "Internal Server Error", {}, None
            ),
            urllib.error.HTTPError(
                "http://localhost:11434/api/chat", 400, "Bad Request", {}, None
            ),
            TimeoutError("Request timed out"),
            OSError("Unexpected socket failure"),
        ]
        for err in errors:
            with (
                patch(
                    "app.services.ollama_skill_extractor.check_ollama_availability",
                    new_callable=AsyncMock,
                    return_value=True,
                ),
                patch("urllib.request.urlopen", side_effect=err),
            ):
                result = await extract_skills_with_ollama("Python resume text")
                self.assertEqual(result, [])


if __name__ == "__main__":
    unittest.main()

