# Proof-of-Skill — Design System (`design/DESIGN_SYSTEM.md`)

> **Source of Truth:** Extracted from `design/proof_of_skill_design_system.md` and all 12 Google Stitch `code.html` exports.

---

## 1. Color Palette
- **Canvas Background:** `#FAFAFC`
- **Card / Surface:** `#FFFFFF` (subtle secondary `#F4F4F6`)
- **Borders:** `#E4E4E7` (hairline 1px neutral)
- **Text Primary:** `#111827` | **Text Secondary:** `#52525B` / `#71717A`
- **Primary Accent (Electric Indigo):** `#4F46E5` (hover `#4338CA`, container `#EEF2FF`, accent `#6366F1`)
- **Semantic Status Colors (strictly for verification & feedback):**
  - **Verified:** `#059669` (container `#ECFDF5`, text `#065F46`)
  - **Partially Verified:** `#B45309` (container `#FFFBEB`, text `#92400E`)
  - **Missing / Error:** `#DC2626` (container `#FEF2F2`, text `#991B1B`)
  - **Unverified / Self-Reported:** `#52525B` (container `#F4F4F6`)

## 2. Typography
- **Page Titles (`h1`):** `text-2xl` (24px), `font-semibold`, `tracking-tight`
- **Section Headings (`h2`):** `text-lg` (18px), `font-semibold`
- **Body Text:** `text-sm` (14px), `leading-relaxed`
- **Captions / Labels / Badges:** `text-xs` (12px), `font-medium`
- **Tabular Numbers:** `tabular-nums` for confidence scores, timers, and test counts

## 3. Font Families
All 12 Stitch exports load:
- **UI Sans:** `Inter`, `Plus Jakarta Sans`
- **Code / Monospace:** `JetBrains Mono`
- **Icons:** `Material Symbols Outlined`

## 4. Spacing System
- Base 4px Tailwind scale: `p-4` (16px), `p-6` (24px) for cards, `gap-4` / `gap-6` for grids, `max-w-7xl mx-auto` for main workspace content.

## 5. Border Radius
- Cards & Modals: `rounded-xl` (12px)
- Buttons & Inputs: `rounded-lg` (8px)
- Status Badges & Pills: `rounded-full`

## 6. Shadows
- Precision minimalism: rely on `border border-zinc-200` and subtle `shadow-xs` / `shadow-sm` rather than heavy drop shadows.

## 7. Buttons
- **Primary:** `bg-[#4F46E5] text-white hover:bg-[#4338CA] rounded-lg`
- **Secondary:** `bg-white border border-zinc-200 text-zinc-800 hover:bg-zinc-50`
- **Ghost:** `text-zinc-700 hover:bg-zinc-100`
- **Danger:** `bg-[#DC2626] text-white hover:bg-red-700`

## 8. Inputs
- `bg-white border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent`

## 9. Cards
- `bg-white border border-zinc-200 rounded-xl p-6`

## 10. Navigation
- **Public (`landing-page`):** Top `<header>` only, no sidebar.
- **Auth (`authentication`):** Centered card, no header or sidebar.
- **Workspace (10 screens):** Sticky `<header>` (`h-14`) + left `<aside>` (`w-60`) with active `#EEF2FF` / `#4F46E5` pill.

## 11. Status Indicators
- `Verified` (`#059669`), `Partially Verified` (`#B45309`), `Unverified` / `Self-Reported` (neutral zinc), `Missing` (`#DC2626`).

## 12. Responsive Design Rules
- Mobile-first breakpoints (`sm:`, `lg:`). Sidebar collapses into a slide-over drawer on `< lg` viewports; multi-column grids stack to `grid-cols-1`.

## 13. Reusable Components
- `Navbar`, `Sidebar`, `MainLayout`, `AuthLayout`, `Button`, `Input`, `StatusBadge`, `Modal`, `Loader`, `EmptyState`, `ErrorState`, `PageHeader`, `Card`, `Dropdown`.

## 14. Screen-by-Screen Design Specifications
1. **Landing Page:** Hero with tagline, problem/solution cards, feature grid, CTA buttons.
2. **Authentication:** Centered `AuthLayout` card with Login/Register tabs and form inputs.
3. **Dashboard:** Readiness summary cards, recent assessments table, quick-action cards.
4. **Resume Analysis:** Drag-and-drop upload zone, parsed sections, extracted skills (`StatusBadge`).
5. **Skill Graph:** Full-height React Flow canvas + node inspector side panel.
6. **Job Analyzer:** JD text input, extracted required skills, gap breakdown.
7. **AI Interview:** Question prompt, webcam/audio controls, transcript & turn history.
8. **Coding Arena:** Split-pane problem statement + Monaco Editor + test case output panel.
9. **Code Defense:** Submitted code viewer + AI defense Q&A panel.
10. **Assessment Reports:** Overall score, rubric breakdown, strengths/weaknesses, evidence links.
11. **Resume Studio:** Side-by-side Original vs. Evidence-Grounded diff + PDF export action.
12. **Profile Settings:** Account form, target role, preferred language, password update.

