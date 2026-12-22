from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth import router as auth_router
from app.api.jobs import router as jobs_router
from app.api.resumes import router as resumes_router
from app.api.skills import router as skills_router
from app.core.config import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup hooks can be added here (e.g., logging, warmup)
    yield
    # Shutdown hooks can be added here


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Backend API for Proof-of-Skill — Don't Just Claim Skills. Prove Them.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router, prefix=settings.api_prefix)
app.include_router(resumes_router, prefix=settings.api_prefix)
app.include_router(skills_router, prefix=settings.api_prefix)
app.include_router(jobs_router, prefix=settings.api_prefix)


@app.get(f"{settings.api_prefix}/health", tags=["Health"])
async def health_check() -> dict[str, str]:
    """Basic health check endpoint (never exposes secrets or DB credentials)."""
    return {
        "status": "ok",
        "service": settings.app_name,
        "environment": settings.app_env,
    }

