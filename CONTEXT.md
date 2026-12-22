# Project Context: Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **GitHub:** https://github.com/Yashrai001/Proof-of-skill  
> **Last Updated:** 2026-12-20  
> **Current Stage:** STAGE 3 — Backend Development (Task 4.3A **COMPLETED AND VERIFIED** — live Neon integration passed; rollback verified in isolated SQLite)  
> **Budget:** ₹0 (Free & Open-Source / Free-Tier Infrastructure)

---

## Project Overview
**Proof-of-Skill** is an AI-powered career-readiness and skill-verification SaaS platform evaluating students' actual technical capabilities via resume/JD analysis, interactive skill graphs, adaptive AI voice/video interviews, Docker-sandboxed coding challenges, code defense, and evidence-grounded resume generation.

## Approved Technology Stack
- **Frontend:** React.js (JavaScript), Vite, Tailwind CSS v4, React Router DOM, React Flow, Monaco Editor
- **Backend (Planned - Stage 3):** Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, JWT + bcrypt
- **Local AI (Planned - Stage 3):** Ollama (LLM), Faster-Whisper (STT), Piper (TTS)
- **Sandbox & Media (Planned):** Docker (`--network=none`, `--memory=128m`, `--cpus=0.5`, 5s timeout), WebRTC + Browser Media APIs
- **Deployment:** Cloudflare Pages (FE), Render (BE), Neon PostgreSQL (DB)

## Current Routes (`frontend/src/App.jsx`)
- `/` → `LandingPage.jsx`
- `/login` → `AuthPage.jsx`
- `/register` → `AuthPage.jsx`
- `/dashboard` → `DashboardPage.jsx`
- `/settings` → `ProfileSettingsPage.jsx`
- `/resumes` → `ResumeAnalysisPage.jsx`
- `/job-analyzer` → `JobAnalyzerPage.jsx`
- `/skill-graph` → `SkillGraphPage.jsx`
- `/interview` → `InterviewPage.jsx`
- `/arena` → `CodingArenaPage.jsx`
- `/code-defense/:submissionId` → `CodeDefensePage.jsx`
- `/reports` → `AssessmentReportsPage.jsx`
- `/resume-studio` → `ResumeStudioPage.jsx`

## Implemented Pages (12 / 12 — ALL FRONTEND PAGES IMPLEMENTED)
- `LandingPage.jsx` (`/`) — `COMPLETED AND VERIFIED`
- `AuthPage.jsx` (`/login`, `/register`) — `COMPLETED AND VERIFIED`
- `DashboardPage.jsx` (`/dashboard`) — `COMPLETED AND VERIFIED`
- `ProfileSettingsPage.jsx` (`/settings`) — `IMPLEMENTED — VERIFICATION PENDING`
- `ResumeAnalysisPage.jsx` (`/resumes`) — `IMPLEMENTED — VERIFICATION PENDING`
- `JobAnalyzerPage.jsx` (`/job-analyzer`) — `IMPLEMENTED — VERIFICATION PENDING`
- `SkillGraphPage.jsx` (`/skill-graph`) — `IMPLEMENTED — VERIFICATION PENDING` (React Flow + status legend)
- `InterviewPage.jsx` (`/interview`) — `IMPLEMENTED — VERIFICATION PENDING` (setup/room/completed, End Interview modal)
- `CodingArenaPage.jsx` (`/arena`) — `IMPLEMENTED — VERIFICATION PENDING` (Monaco Editor, C++/Python/Java)
- `CodeDefensePage.jsx` (`/code-defense/:submissionId`) — `IMPLEMENTED — VERIFICATION PENDING` (read-only Monaco viewer)
- `AssessmentReportsPage.jsx` (`/reports`) — `IMPLEMENTED — VERIFICATION PENDING` (SVG Competency Radar, 7 dimensions, history table + modal)
- `ResumeStudioPage.jsx` (`/resume-studio`) — `IMPLEMENTED — VERIFICATION PENDING` (2-column diff view, Accept/Reject/Remove Claim, live resume preview toggle)

## Not Implemented Pages (0 / 12)
- None — all 12 Stitch-designed frontend pages are implemented!

## Reusable Components (`frontend/COMPONENTS.md`)
- **Layouts:** `Navbar`, `Sidebar`, `MainLayout`, `AuthLayout`
- **Common:** `Button`, `Input`, `StatusBadge`, `Modal`, `Loader`, `EmptyState`, `ErrorState`, `PageHeader`, `Card`, `Dropdown`

## Current Folder Structure
```text
d:\Proof-of-skill\
├── PRD.md, IMPLEMENTATION.md, CONTEXT.md, TASKS.md, CHANGELOG.md, DESIGN_AUDIT.md
├── design/                # 12 Google Stitch code.html exports + DESIGN_SYSTEM.md + COMPONENT_MAPPING.md
└── frontend/
    └── src/
        ├── components/common/ (10 components)
        ├── components/layout/ (Navbar, Sidebar)
        ├── layouts/           (MainLayout, AuthLayout)
        ├── data/              (dashboardMockData.js)
        ├── pages/             (LandingPage.jsx, AuthPage.jsx, DashboardPage.jsx)
        ├── services/api.js    (placeholder)
        ├── App.jsx, index.css, main.jsx
```

## Known Issues & Decisions
- Backend (`backend/`), Docker sandboxes (`docker/`), and Auth APIs are not started yet (Stage 3).
- Shared `Navbar.jsx` does not yet include the Stitch search (`⌘K`), notifications dropdown, or profile menu dropdown.
- **Not yet decided:** PDF export method (`jsPDF`/print vs `WeasyPrint`). Hardware confirmed: **8 GB RAM, NVIDIA GTX 1650 (4 GB VRAM)** → recommended local model `qwen2.5:3b` (Ollama **not installed** locally yet).
- **Job Analyzer & Skill Gap API (Stage 3 – Task 6 — COMPLETED AND VERIFIED):** Stateless `POST /api/jobs/analyze` (`backend/app/schemas/job.py`, `backend/app/services/job_analyzer.py`, `backend/app/api/jobs.py`, registered in `main.py`). Reuses `SKILL_CATALOG`/`_has_skill_token()` + optional `extract_skills_with_ollama()`, conservative alias map (`postgres`→`postgresql`, `js`→`javascript`, `rest api`→`rest apis`), exact weights (`VERIFIED=1.00`, `PARTIALLY_VERIFIED=0.50`, `UNVERIFIED/SELF_REPORTED=0.15`, `MISSING=0.00`), read-only DB access. Tests: `test_jobs_api` (`6/6 OK`, **58/58** total backend tests OK). Zero migrations.
- **Ollama Config (`backend/app/core/config.py`):** `OLLAMA_ENABLED=false`, `OLLAMA_BASE_URL=http://localhost:11434`, `OLLAMA_MODEL=qwen2.5:3b`, `OLLAMA_TIMEOUT_SECONDS=5.0`, `OLLAMA_INFERENCE_TIMEOUT_SECONDS=60.0`. Helpers: `backend/app/services/ollama_client.py` (`check_ollama_availability()`), `backend/app/services/ollama_skill_extractor.py` (`extract_skills_with_ollama()`). Integrated into `POST /api/resumes/{resume_id}/parse` (`backend/app/api/resumes.py`). Tests: `test_ollama_client` (6/6), `test_ai_schemas` (12/12), `test_ollama_skill_extractor` (17/17), `test_resume_ai_integration` (11/11) — **46/46 mocked tests passed**.

## Documentation Update Policy
- **"After completing every meaningful implementation task, update CONTEXT.md, TASKS.md and CHANGELOG.md. Commit and push these changes to GitHub so future development sessions always begin with the latest project state."**
- **"Never mark a feature visually verified without explicit confirmation from the developer."**

## Next Pending Task
- **Live Ollama verification** (when Ollama + `qwen2.5:3b` are installed locally) or **next Stage 3 backend module** (Faster-Whisper, Piper, Docker sandboxes, Job Analyzer API).
