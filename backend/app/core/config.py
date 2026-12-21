from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables / .env file."""

    app_name: str = "Proof-of-Skill API"
    app_env: str = "development"
    api_prefix: str = "/api"
    host: str = "0.0.0.0"
    port: int = 8000

    # PostgreSQL (required in .env for live DB operations)
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/proof_of_skill"

    # JWT Authentication (override via .env; never hardcode production secrets)
    jwt_secret_key: str = "dev-only-insecure-secret-change-me"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60

    # Comma-separated list of allowed CORS origins
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    # Resume upload settings (local dev storage; non-durable on Render free tier)
    resume_storage_dir: str = "storage/resumes"
    max_resume_upload_bytes: int = 5 * 1024 * 1024  # 5 MB

    # Optional local Ollama AI integration (disabled by default)
    ollama_enabled: bool = False
    ollama_base_url: str = "http://localhost:11434"
    ollama_model: str = "qwen2.5:3b"
    ollama_timeout_seconds: float = 5.0
    ollama_inference_timeout_seconds: float = 60.0

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

