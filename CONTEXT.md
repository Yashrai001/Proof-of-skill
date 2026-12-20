# Project Context: Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **Last Updated:** 2026-12-20  
> **Current Phase:** STAGE 2 — Frontend Development (Foundation complete; individual pages pending)  
> **Development Mode:** Solo Developer + AI Coding Agents  
> **Budget:** ₹0 (Free & Open-Source / Free-Tier Infrastructure)

---

## Project Overview
**Proof-of-Skill** is an AI-powered career-readiness and skill-verification SaaS platform that evaluates students' actual technical capabilities rather than relying on self-reported resume claims.

- **Core Flow:** Resume Analysis → JD Gap Matching → Interactive Skill Graph → AI Voice/Video Interviews → Docker-Sandboxed Coding Arena → Code Defense → Evidence-Grounded Resume Studio.
- **Key Rule:** A skill is never marked `verified` from a resume alone; it requires recorded `evidence`.

---

## Technology Stack
| Layer | Technology |
|---|---|
| **Frontend** | React.js (JavaScript), Vite, Tailwind CSS v4, React Router DOM, React Flow, Monaco Editor |
| **Backend (Planned)** | Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, JWT + bcrypt |
| **Local AI (Planned)** | Ollama (LLM), Faster-Whisper (STT), Piper (TTS) |
| **Sandbox & Media (Planned)** | Docker (`--network=none`), WebRTC + Browser Media APIs |
| **Deployment & VCS** | Git + GitHub, Cloudflare Pages (FE), Render (BE), Neon PostgreSQL (DB) |

---

## Implemented Features
- **Stage 1 (Planning & Design):** `PRD.md`, `IMPLEMENTATION.md`, `DESIGN_AUDIT.md`, 12 organized Stitch exports in `design/`, `design/DESIGN_SYSTEM.md`, `design/COMPONENT_MAPPING.md`.
- **Stage 2 (Frontend Foundation):**
  - Vite + React + Tailwind v4 project scaffolded in `frontend/` with all required dependencies installed and `npm run build` verified.
  - Design tokens configured in `frontend/src/index.css` (`#FAFAFC`, `#4F46E5`, `#059669`, `#B45309`, `#DC2626`).
  - Placeholder API client created at `frontend/src/services/api.js`.
  - 14 reusable components created and documented in `frontend/COMPONENTS.md`:
    - Layouts: `Navbar`, `Sidebar`, `MainLayout`, `AuthLayout`
    - Common: `Button`, `Input`, `StatusBadge`, `Modal`, `Loader`, `EmptyState`, `ErrorState`, `PageHeader`, `Card`, `Dropdown`
- **No individual application pages (`frontend/src/pages/`) or backend (`backend/`, `docker/`) code have been implemented yet.**

---

## Current Bugs and Issues
- None known. `frontend/` production build (`npm run build`) succeeded cleanly.
- Note: `frontend/` has `src/App.jsx` rendering only a placeholder home screen until the 12 pages are built.

---

## Current Task
- Project context management documentation established (`CONTEXT.md`, `TASKS.md`, `CHANGELOG.md`).

## Exact Next Development Task
1. Start implementing **Stage 2 Frontend Pages** in `frontend/src/pages/`, beginning with:
   - `LandingPage.jsx` (`/`) using `design/landing-page/code.html`
   - `AuthPage.jsx` (`/login`, `/register`) using `design/authentication/code.html` and `AuthLayout`
   - `DashboardPage.jsx` (`/dashboard`) using `design/dashboard/code.html` and `MainLayout`
2. Wire routes in `frontend/src/App.jsx`.

---

## Important Constraints & Decisions
- **100% Local AI:** Ollama, Faster-Whisper, and Piper — no paid cloud AI APIs.
- **Docker Security:** Untrusted code runs only inside ephemeral Docker containers (`--network=none`, `--memory=128m`, `--cpus=0.5`, 5s timeout), never on the FastAPI host.
- **Render Free-Tier Limit:** Cannot run Ollama, Faster-Whisper, or Docker-in-Docker; AI and code execution run locally/self-hosted.
- **Not Yet Decided:** Exact Ollama model (`llama3.1:8b` vs `qwen2.5-coder:7b`), PDF export method (`jsPDF`/print vs `WeasyPrint`).
- **Rule:** Never modify `PRD.md` or `IMPLEMENTATION.md` without explicit approval. Always update `CONTEXT.md`, `TASKS.md`, and `CHANGELOG.md` after major milestones.

---

## Key Files
- `PRD.md` — Product requirements (23 modules, 12 DB entities, API & security specs)
- `IMPLEMENTATION.md` — 32-section technical blueprint & 3-stage roadmap
- `CONTEXT.md` — Current project state (read first in new sessions)
- `TASKS.md` — Completed / In Progress / Pending tracker
- `CHANGELOG.md` — Chronological log of changes
- `DESIGN_AUDIT.md` — Audit of the 12 Google Stitch exports
- `design/DESIGN_SYSTEM.md` & `design/COMPONENT_MAPPING.md` — UI tokens & page mappings
- `frontend/COMPONENTS.md` — Props & usage for all 14 shared React components
