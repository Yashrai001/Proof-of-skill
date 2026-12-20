# Proof-of-Skill — UI/UX Design Exports (`design/`)

## 1. Overview of the Google Stitch Exports

This directory contains the exported UI/UX screen designs and design system specification generated via **Google Stitch** for the **Proof-of-Skill** SaaS platform.

Each screen is exported as a self-contained HTML file (`code.html`) using Tailwind CSS (via CDN), Google Fonts, and inline SVG/iconography, accompanied by `proof_of_skill_design_system.md` which defines the color palette, typography, spacing, and component tokens.

> **Important:** These files are **UI/UX visual references only**. Do not mix them directly into production `frontend/` source code.

---

## 2. List of Available Screens (12 Screens)

| # | Screen Name | Folder | File | Original Export Folder |
|---|---|---|---|---|
| 1 | Landing Page | `landing-page/` | `code.html` | `landing_page/` |
| 2 | Login & Registration | `authentication/` | `code.html` | `login_registration/` |
| 3 | Student Dashboard | `dashboard/` | `code.html` | `student_dashboard/` |
| 4 | Resume Analysis | `resume-analysis/` | `code.html` | `resume_analysis/` |
| 5 | Skill & Claim Graph | `skill-graph/` | `code.html` | `skill_and_claim_graph/` |
| 6 | Job Description Analyzer | `job-analyzer/` | `code.html` | `job_description_analyzer/` |
| 7 | AI Technical Interview | `ai-interview/` | `code.html` | `ai_interview/` |
| 8 | Interactive Coding Arena | `coding-arena/` | `code.html` | `coding_arena/` |
| 9 | Code Defense | `code-defense/` | `code.html` | `code_defense/` |
| 10 | Assessment Reports | `assessment-reports/` | `code.html` | `assessment_reports/` |
| 11 | Evidence-Grounded Resume Studio | `resume-studio/` | `code.html` | `resume_studio/` |
| 12 | Profile & Settings | `profile-settings/` | `code.html` | `profile_settings/` |

---

## 3. Folder Structure

```text
design/
├── README.md
├── proof_of_skill_design_system.md
├── ai-interview/
│   └── code.html
├── assessment-reports/
│   └── code.html
├── authentication/
│   └── code.html
├── code-defense/
│   └── code.html
├── coding-arena/
│   └── code.html
├── dashboard/
│   └── code.html
├── job-analyzer/
│   └── code.html
├── landing-page/
│   └── code.html
├── profile-settings/
│   └── code.html
├── resume-analysis/
│   └── code.html
├── resume-studio/
│   └── code.html
└── skill-graph/
    └── code.html
```

---

## 4. Associated Assets

- **Design System Specification:** `proof_of_skill_design_system.md` (9,340 bytes) — defines tokens, typography, color palette, and component patterns.
- **External Assets:** All `code.html` files are self-contained and reference Tailwind CSS CDN, Google Fonts, and inline SVGs. No separate local image, font, or CSS/JS asset folders were included in the Stitch export.

---

## 5. Original File Locations

- **Source Archive Extracted Path:** `D:\stitch_proof_of_skill_saas_platform\stitch_proof_of_skill_saas_platform\`
- All original files in the source folder were preserved untouched.

---

## 6. Notes About Missing or Incomplete Screens

- All 12 core application screen groups from the PRD have a corresponding `code.html` export.
- Sub-states (e.g., empty states, error modals, voice/video permission prompts, and PDF export preview modals) are not exported as separate HTML files and should be implemented in React following `proof_of_skill_design_system.md`.

---

## 7. Instructions for Developers & AI Coding Agents

1. **Previewing Designs:** Open any `design/<screen>/code.html` directly in a web browser to inspect the layout, spacing, and visual hierarchy.
2. **Design Tokens:** Always consult `design/proof_of_skill_design_system.md` before creating Tailwind config or shared UI components in `frontend/`.
3. **Component Translation:** Translate static HTML/Tailwind blocks into modular, reusable React.js components (`frontend/src/components/` and `frontend/src/pages/`).
4. **No Hardcoded Data:** Replace all placeholder/static text in `code.html` with live data from the FastAPI backend APIs documented in `PRD.md`.
5. **Keep Reference Clean:** Never modify or delete files inside `design/` during application development.

