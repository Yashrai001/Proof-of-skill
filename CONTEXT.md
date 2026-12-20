# Project Context: Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **GitHub:** https://github.com/Yashrai001/Proof-of-skill  
> **Last Updated:** 2026-12-20  
> **Current Stage:** STAGE 3 — Backend Development (Tasks 1–2 foundation & 12 SQLAlchemy models complete; Neon PostgreSQL 18.7 connected & verified; initial Alembic migration ready to generate)  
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
- **Not yet decided:** Exact Ollama model (`llama3.1:8b` vs `qwen2.5-coder:7b`), PDF export method (`jsPDF`/print vs `WeasyPrint`).

## Documentation Update Policy
- **"After completing every meaningful implementation task, update CONTEXT.md, TASKS.md and CHANGELOG.md. Commit and push these changes to GitHub so future development sessions always begin with the latest project state."**
- **"Never mark a feature visually verified without explicit confirmation from the developer."**

## Next Pending Task
- Generate & apply initial Alembic migration (`alembic revision --autogenerate -m "initial schema"` and `alembic upgrade head`) against the connected Neon PostgreSQL 18.7 database, then implement **Stage 3 Task 3: Authentication API (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`)**.
