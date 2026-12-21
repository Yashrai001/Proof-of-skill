import asyncio
import urllib.error
import urllib.request
from app.core.config import settings


def _ping_ollama_sync(url: str, timeout: float) -> bool:
    req = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return 200 <= resp.status < 300
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError):
        return False


async def check_ollama_availability() -> bool:
    """Check whether the local Ollama server responds at /api/tags.

    Returns False immediately when OLLAMA_ENABLED is False, or on any
    connection, timeout, or non-2xx HTTP error.
    """
    if not settings.ollama_enabled:
        return False

    base_url = settings.ollama_base_url.rstrip("/")
    url = f"{base_url}/api/tags"
    return await asyncio.to_thread(
        _ping_ollama_sync,
        url,
        settings.ollama_timeout_seconds,
    )

