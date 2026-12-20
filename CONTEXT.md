# Project Context: Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **GitHub:** https://github.com/Yashrai001/Proof-of-skill  
> **Last Updated:** 2026-12-20  
> **Current Stage:** STAGE 2 — Frontend Development (4 / 12 pages implemented & build verified)  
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

## Implemented Pages (4 / 12)
- `LandingPage.jsx` — `IMPLEMENTED — VISUALLY VERIFIED` (all 8 sections from `design/landing-page/code.html`, reuses `StatusBadge`)
- `AuthPage.jsx` — `IMPLEMENTED — BUILD VERIFIED` (split-panel layout from `design/authentication/code.html`, `/login` & `/register`, validation, password toggle, reuses `Button`, `Input`, `Dropdown`, `StatusBadge`)
- `DashboardPage.jsx` — `IMPLEMENTED — BUILD VERIFIED` (`design/dashboard/code.html`, 4 KPIs, SVG donut chart, recent activity, clickable assessments table + modal, 4 recommended activities, mock data in `frontend/src/data/dashboardMockData.js`, reuses `MainLayout`, `Card`, `Button`, `StatusBadge`, `Modal`)
- `ProfileSettingsPage.jsx` — `IMPLEMENTED — BUILD VERIFIED` (`design/profile-settings/code.html`, identity summary, personal/academic form with validation & save/cancel, connected profiles, privacy/2FA checkboxes, delete account modal, reuses `MainLayout`, `Card`, `Button`, `Input`, `Modal`)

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
- Implement **`ResumeAnalysisPage.jsx`** (`/resumes`) using `design/resume-analysis/code.html` and `MainLayout`, then wire `/resumes` in `frontend/src/App.jsx`.
