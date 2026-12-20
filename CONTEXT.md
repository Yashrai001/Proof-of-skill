# Project Context: Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **GitHub:** https://github.com/Yashrai001/Proof-of-skill  
> **Last Updated:** 2026-12-20  
> **Current Stage:** STAGE 2 — Frontend Development (5 / 12 pages implemented & build verified)  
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

## Implemented Pages (5 / 12)
- `LandingPage.jsx` — `IMPLEMENTED — VISUALLY VERIFIED`
- `AuthPage.jsx` — `IMPLEMENTED — BUILD VERIFIED`
- `DashboardPage.jsx` — `IMPLEMENTED — BUILD VERIFIED` (mock data in `frontend/src/data/dashboardMockData.js`)
- `ProfileSettingsPage.jsx` — `IMPLEMENTED — BUILD VERIFIED`
- `ResumeAnalysisPage.jsx` — `IMPLEMENTED — BUILD VERIFIED` (`design/resume-analysis/code.html`, 3-state workflow: Upload w/ drag-drop PDF/DOCX & 10MB validation, Extracted Review editable form, Skill Analysis w/ `Unverified`/`Self-Reported` badges, mock data in `frontend/src/data/resumeMockData.js`)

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
- Implement **`JobAnalyzerPage.jsx`** (`/job-analyzer`) using `design/job-analyzer/code.html` and `MainLayout`, then wire `/job-analyzer` in `frontend/src/App.jsx`.
