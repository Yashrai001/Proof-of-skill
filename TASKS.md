# Tasks: Proof-of-Skill

> **Last Updated:** 2026-12-20  
> **Current Stage:** STAGE 2 — Frontend Development (**12 / 12 pages implemented**: 3 verified, 9 pending verification, 0 not implemented)

---

## Frontend Pages Tracking Table

| # | Page | Route | Implementation Status | Build Verified | Visual Verified | Remaining Work |
|---|---|---|---|---|---|---|
| 1 | `LandingPage.jsx` | `/` | `COMPLETED AND VERIFIED` | Yes (`npm run build`) | Confirmed by developer | Wire CTAs to `/login` / `/register` when ready |
| 2 | `AuthPage.jsx` | `/login`, `/register` | `COMPLETED AND VERIFIED` | Yes (`npm run build`) | Confirmed by developer | Connect Stage 3 Auth API |
| 3 | `DashboardPage.jsx` | `/dashboard` | `COMPLETED AND VERIFIED` | Yes (`npm run build`) | Confirmed by developer | Connect Stage 3 API; optional Navbar search/menus |
| 4 | `ProfileSettingsPage.jsx` | `/settings` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Profile & Delete APIs |
| 5 | `ResumeAnalysisPage.jsx` | `/resumes` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Upload & Ollama analysis APIs |
| 6 | `JobAnalyzerPage.jsx` | `/job-analyzer` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 JD Analysis & Gap APIs |
| 7 | `SkillGraphPage.jsx` | `/skill-graph` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 `/api/skills/graph` API |
| 8 | `InterviewPage.jsx` | `/interview` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Ollama, Faster-Whisper, Piper & WebRTC |
| 9 | `CodingArenaPage.jsx` | `/arena` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Docker sandbox execution API |
| 10 | `CodeDefensePage.jsx` | `/code-defense/:submissionId` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Submission & Ollama Defense APIs |
| 11 | `AssessmentReportsPage.jsx` | `/reports` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 `/api/assessments` API |
| 12 | `ResumeStudioPage.jsx` | `/resume-studio` | `IMPLEMENTED — VERIFICATION PENDING` | Yes (`npm run build`) | Pending developer confirmation | Connect Stage 3 Resume Studio & PDF Export APIs |

---

## Completed Foundations
- [x] Stage 1: `PRD.md`, `IMPLEMENTATION.md`, `DESIGN_AUDIT.md`, `design/` (12 Stitch exports + `DESIGN_SYSTEM.md` + `COMPONENT_MAPPING.md`)
- [x] Stage 2 Setup: Vite + React.js + Tailwind CSS v4 + React Router + React Flow + Monaco Editor + `.gitignore` + `services/api.js`
- [x] Shared Components (14): `Navbar`, `Sidebar`, `MainLayout`, `AuthLayout`, `Button`, `Input`, `StatusBadge`, `Modal`, `Loader`, `EmptyState`, `ErrorState`, `PageHeader`, `Card`, `Dropdown`

## Pending (Stage 3 — Backend & Deployment)
- [x] Initialize `backend/` foundation (FastAPI, `core/config.py`, `core/database.py`, `core/security.py`, Alembic config, `requirements.txt`, `.env.example`, `.gitignore`, `GET /api/health`) — imports, `bcrypt`, and JWT tests passed
- [x] Implement 12 SQLAlchemy 2.x ORM models (`backend/app/models/`) + wire into `alembic/env.py` (all 12 tables & relationships verified in isolated in-memory test DB)
- [x] Configure `backend/.env` (Git-ignored) with Neon PostgreSQL 18.7 (`fragrant-firefly-30396969`) & verify live SQLAlchemy connection
- [x] Generate, review, apply & verify initial Alembic migration `30d2fcbdecbc` (`30d2fcbdecbc_initial_schema.py`) on Neon PostgreSQL 18.7 — 12/12 tables, 15 FKs, 20 indexes, `uq_user_skill_name`, and `skill_status_enum` verified
- [x] Implement JWT + bcrypt auth endpoints (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`) & `get_current_user` dependency + `full_name` persistence migration `8f89e0fcd524` — verified in isolated test DB AND live Neon PostgreSQL 18.7
- [x] Implement Resume Upload API (`POST /api/resumes/upload`, PDF/DOCX validation, 5 MB limit, UUID local dev storage, migration `da0149e6ed15` applied & verified on Neon)
- [x] Implement PDF/DOCX resume text extraction (`POST /api/resumes/{resume_id}/extract`, `pypdf` + `python-docx`, scanned PDF `ocr_required`, ownership & path-traversal checks) — isolated tests passed
- [x] Implement deterministic structured resume parsing (`POST /api/resumes/{resume_id}/parse`) + `Resume.parsed_data` persistence + idempotent `Skill`/`SkillEvidence` upsert — **COMPLETED AND VERIFIED** (live Neon end-to-end passed; rollback verified in isolated SQLite, not live Neon fault injection)
- [x] Apply Alembic migration `b4c8e1a9d203` (`add_parsed_data_to_resumes`) to Neon PostgreSQL — verified `parsed_data JSON NULL` at `b4c8e1a9d203 (head)`
- [x] **Task 4.3B.1:** Ollama configuration (`config.py`, disabled by default, `qwen2.5:3b`) & availability helper (`ollama_client.py`) + `backend/tests/test_ollama_client.py` — **COMPLETED AND VERIFIED (mocked automated tests; live Ollama verification pending)**
- [x] **Task 4.3B.2A:** Strict Pydantic v2 AI response schemas (`backend/app/schemas/ai.py`) + `backend/tests/test_ai_schemas.py` — **COMPLETED AND VERIFIED (12/12 tests OK)**
- [x] **Task 4.3B.2B:** Ollama skill extraction service (`backend/app/services/ollama_skill_extractor.py`, `ollama_inference_timeout_seconds = 60.0` in `config.py`, `.env.example` updated) — **COMPLETED AND VERIFIED (mocked automated tests; live Ollama verification pending)**
- [x] **Task 4.3B.2C:** Unit tests for `ollama_skill_extractor.py` (`backend/tests/test_ollama_skill_extractor.py`) — **COMPLETED AND VERIFIED (17/17 OK; 35/35 regression OK; live Ollama verification pending)**
- [x] **Task 4.3B.3:** Integrate Ollama AI skill extraction into resume parsing pipeline (`backend/app/api/resumes.py` `_merge_skills()`, `_run_ai_skill_extraction()`, `db.rollback()` before inference, re-fetch & revalidate before atomic commit) + `backend/tests/test_resume_ai_integration.py` — **COMPLETED AND VERIFIED (11/11 integration OK; 35/35 regression OK; live Ollama verification pending)**
- [x] **Task 4.3B.5E:** Ollama JSON Schema structured output (`format: AISkillExtractionResult.model_json_schema()`, `options.temperature: 0`) — **COMPLETED AND VERIFIED** (`Ollama 0.40.25`, `46/46` regression OK, 3/3 live runs returned 8/8 valid skills in `6.62–6.99s`, full `parse_resume()` merged `GraphQL` in `6.66s`, `VERIFIED`/`PARTIALLY_VERIFIED` preserved, fallback `2.05s`; `OLLAMA_ENABLED` remains `False`)
- [x] **Stage 3 – Task 5:** Skills & Skill Graph API (`GET /api/skills`, `GET /api/skills/graph`, `GET /api/skills/{skill_id}`) — **COMPLETED AND VERIFIED** (`backend/app/schemas/skill.py`, `backend/app/api/skills.py`, `main.py` router wired, `backend/tests/test_skills_api.py` 6/6 OK, 52/52 total backend tests OK; no migration required)
- [x] **Stage 3 – Task 6:** Stateless Job Analyzer & Skill Gap API (`POST /api/jobs/analyze`) — **COMPLETED AND VERIFIED** (`backend/app/schemas/job.py`, `backend/app/services/job_analyzer.py`, `backend/app/api/jobs.py`, `main.py` router wired, `backend/tests/test_jobs_api.py` 6/6 OK, 58/58 total backend tests OK; no migration required)
- [x] **Stage 3 – Task 7:** Frontend Authentication Integration (`AuthContext.jsx`, `ProtectedRoute.jsx`, `api.js`, `App.jsx`, `AuthPage.jsx`, `Navbar.jsx`) — **COMPLETED AND VERIFIED** (`npm run build` passed in `717ms`; live API & manual browser verification confirmed by developer)
- [x] **Stage 3 – Task 8:** Job Analyzer Frontend Integration (`frontend/src/pages/JobAnalyzerPage.jsx` → `POST /api/jobs/analyze`) — **COMPLETED AND VERIFIED** (`npm run build` passed in `733ms`; manual browser verification confirmed by developer)
- [x] **Stage 3 – Task 9:** Skill Graph Frontend Integration (`frontend/src/pages/SkillGraphPage.jsx` → `GET /api/skills/graph`) — **COMPLETED AND VERIFIED** (`npm run build` passed in `549ms`; developer confirmed extracted skills appear in `/skill-graph`)
- [x] **Stage 3 – Task 10:** Resume Analysis Frontend Integration (`frontend/src/pages/ResumeAnalysisPage.jsx` + `api.js` `postFormData` → `/resumes/upload`, `/extract`, `/parse`) — **COMPLETED AND VERIFIED** (`npm run build` passed in `863ms`; zero mock data; developer confirmed upload/extract/parse workflow)
- [x] **Stage 3 – Task 11:** Resume Retrieval & Frontend Persistence (`GET /api/resumes`, `GET /api/resumes/{resume_id}`, `ResumeAnalysisPage.jsx` mount hydration) — **COMPLETED AND VERIFIED** (`62/62` backend tests OK, `npm run build` passed in `1.02s`; manual browser verification confirmed: resume persists across navigation & refresh, extracted skills appear in `/skill-graph`; no migration required)
- [x] **Stage 3 – Task 12:** Dashboard Frontend Integration (`frontend/src/pages/DashboardPage.jsx` → `GET /api/skills`, `GET /api/resumes`, `AuthContext`) — **COMPLETED AND VERIFIED** (`npm run build` passed in `752ms`; code-level error/auth/empty-state inspection passed; manual browser verification confirmed by developer)
- [x] **Stage 3 – Task 13:** Profile Settings API & Frontend Integration (`PATCH /api/auth/me`, `DELETE /api/auth/me`, `ProfileSettingsPage.jsx`, `AuthContext.updateUser`, `api.patch`) — **IMPLEMENTED — VERIFICATION PENDING** (`65/65` backend tests OK, `npm run build` passed in `363ms`; live browser verification pending; no migration required)
- [ ] Run `pytest` suite and integrate live APIs with `frontend/`
- [ ] Deploy FE (Cloudflare Pages), DB (Neon), BE (Render)
