import asyncio
import unittest
import urllib.error
from unittest.mock import MagicMock, patch

from app.core.config import settings
from app.services.ollama_client import check_ollama_availability


class TestOllamaAvailability(unittest.TestCase):
    def setUp(self):
        self._orig_enabled = settings.ollama_enabled
        self._orig_base_url = settings.ollama_base_url
        self._orig_timeout = settings.ollama_timeout_seconds

    def tearDown(self):
        settings.ollama_enabled = self._orig_enabled
        settings.ollama_base_url = self._orig_base_url
        settings.ollama_timeout_seconds = self._orig_timeout

    def test_ollama_disabled_makes_no_http_call(self):
        settings.ollama_enabled = False
        with patch("urllib.request.urlopen") as mock_open:
            result = asyncio.run(check_ollama_availability())
            self.assertFalse(result)
            mock_open.assert_not_called()

    def test_ollama_available_returns_true_on_200(self):
        settings.ollama_enabled = True
        mock_resp = MagicMock()
        mock_resp.status = 200
        mock_resp.__enter__.return_value = mock_resp
        with patch("urllib.request.urlopen", return_value=mock_resp):
            result = asyncio.run(check_ollama_availability())
            self.assertTrue(result)

    def test_ollama_unavailable_returns_false_on_url_error(self):
        settings.ollama_enabled = True
        with patch("urllib.request.urlopen", side_effect=urllib.error.URLError("Connection refused")):
            result = asyncio.run(check_ollama_availability())
            self.assertFalse(result)

    def test_ollama_timeout_returns_false(self):
        settings.ollama_enabled = True
        with patch("urllib.request.urlopen", side_effect=TimeoutError("Request timed out")):
            result = asyncio.run(check_ollama_availability())
            self.assertFalse(result)

    def test_ollama_http_500_returns_false(self):
        settings.ollama_enabled = True
        err = urllib.error.HTTPError(
            "http://localhost:11434/api/tags", 500, "Internal Server Error", {}, None
        )
        with patch("urllib.request.urlopen", side_effect=err):
            result = asyncio.run(check_ollama_availability())
            self.assertFalse(result)

    def test_trailing_slash_handling(self):
        settings.ollama_enabled = True
        settings.ollama_base_url = "http://localhost:11434/"
        mock_resp = MagicMock()
        mock_resp.status = 200
        mock_resp.__enter__.return_value = mock_resp
        with patch("urllib.request.urlopen", return_value=mock_resp) as mock_open:
            result = asyncio.run(check_ollama_availability())
            self.assertTrue(result)
            called_req = mock_open.call_args[0][0]
            self.assertEqual(called_req.full_url, "http://localhost:11434/api/tags")


if __name__ == "__main__":
    unittest.main()

