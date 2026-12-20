---
name: "Proof-of-Skill Design System"
description: "Precision developer-focused SaaS design system for AI-powered career intelligence and evidence-based skill verification."
---

## Overview

Proof-of-Skill is an AI-powered career readiness and skill verification platform built around one principle: *your skills should be demonstrated, not just mentioned.* The interface is designed for ambitious engineering students and early-career developers who expect the clarity, speed, and technical credibility of Linear, Vercel, Stripe, and Raycast.

The aesthetic is **precision minimalism**: crisp off-white and pure white surfaces, hairline neutral borders, restrained electric indigo accents, and tabular numeric typography. Visual hierarchy comes from typographic contrast, generous whitespace, and subtle surface steps rather than heavy drop shadows, glassmorphism, or decorative gradients.

## Colors

The palette pairs a clean neutral canvas with an electric indigo primary accent and strict semantic status colors.

- **Primary (Electric Indigo):** Used exclusively for primary actions, active navigation states, focus rings, and AI verification highlights.
- **Neutrals (Zinc / Slate):** Pure white cards sit on a soft off-white canvas (`#FAFAFC`), separated by hairline neutral borders (`#E4E4E7`) and near-black typography (`#111827`).
- **Semantic Status:** Emerald green (`Verified`), Amber (`Partially Verified`), Neutral grey (`Unverified`), and Muted red (`Missing / Error`) are reserved strictly for skill verification states, assessment scores, and system feedback—never used decoratively.

```yaml
colors:
  accent: "#6366F1"
  success: "#059669"
  on-success: "#1C1C1C"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEF2F2"
  on-error-container: "#991B1B"
  light:
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-container: "#EEF2FF"
    on-primary-container: "#312E81"
    secondary: "#18181B"
    on-secondary: "#FFFFFF"
    secondary-container: "#F4F4F6"
    on-secondary-container: "#27272A"
    background: "#FAFAFC"
    on-background: "#111827"
    surface: "#FFFFFF"
    surface-dim: "#F4F4F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F8FA"
    surface-container: "#F4F4F6"
    surface-container-high: "#ECECF0"
    surface-container-highest: "#E4E4E7"
    on-surface: "#111827"
    on-surface-variant: "#52525B"
    outline: "#71717A"
    outline-variant: "#E4E4E7"
  dark:
    primary: "#818CF8"
    on-primary: "#1E1B4B"
    primary-container: "#312E81"
    on-primary-container: "#E0E7FF"
    secondary: "#E4E4E7"
    on-secondary: "#18181B"
    secondary-container: "#27272A"
    on-secondary-container: "#F4F4F5"
    background: "#0B0B0F"
    on-background: "#F4F4F5"
    surface: "#111116"
    surface-dim: "#0B0B0F"
    surface-container-lowest: "#09090D"
    surface-container-low: "#16161D"
    surface-container: "#1C1C24"
    surface-container-high: "#23232D"
    surface-container-highest: "#2C2C38"
    on-surface: "#F4F4F5"
    on-surface-variant: "#A1A1AA"
    outline: "#71717A"
    outline-variant: "#27272A"
```

## Typography

A three-role typographic system optimized for both marketing clarity and dense technical interfaces:

- **Plus Jakarta Sans** (`headline`) gives page titles, hero statements, and KPI figures a sharp, modern geometric presence.
- **Inter** (`body`) handles all UI labels, navigation, tables, and long-form assessment feedback with crisp legibility at small sizes.
- **JetBrains Mono** (`mono`) is used for code snippets, complexity badges (`O(log n)`), timestamps, and technical identifiers.

All numeric metrics, percentages, dates, and table columns must apply `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent `240px` left sidebar and a fluid main content area capped at `1360px` with `24px`–`32px` page padding on desktop (`1280px` and `1440px`). On tablet (`768px`–`1024px`) and mobile (`390px`), the sidebar collapses behind a header menu button, multi-column grids collapse to single-column stacks, and horizontal tables scroll cleanly inside their container. All spacing follows a strict `4px` / `8px` grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Proof-of-Skill relies on **crisp hairline borders and tonal surface steps** rather than heavy shadows. Cards sit on `#FFFFFF` with a `1px` `outline-variant` (`#E4E4E7`) border and an ultra-subtle `0 1px 2px rgba(17, 24, 39, 0.04)` shadow. Interactive dropdowns and modals use a clean `0 10px 25px -5px rgba(17, 24, 39, 0.08)` elevation.

**Do's and Don'ts:**
- **Do** use hairline `1px` borders (`border-light-outline-variant`) and whitespace to separate sections.
- **Do** use `tabular-nums` on all scores, skill counts, dates, and confidence percentages.
- **Don't** use `backdrop-blur`, glassmorphism, neon glow blobs, or oversized decorative gradients.
- **Don't** place colored `border-l-4` accent stripes on cards.

## Shapes

Controlled, technical corner radii: `6px` (`sm`) for badges, code tags, and small controls; `8px` (`DEFAULT`) for buttons and inputs; `12px` (`md`) for dashboard cards and panels; `16px` (`lg`) for modals and feature containers; `9999px` (`full`) for status pills and avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, mechanical, and restrained. Button hovers, tab switches, and focus rings respond in `120ms`. Panels, drawers, and modals enter in `200ms` with an ease-out curve. Nothing loops decoratively; subtle pulse indicators are reserved strictly for live AI speaking/listening states in the Interview Room.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, evidence-based, and encouraging without hype. Avoid buzzwords like "supercharge," "revolutionize," or "unleash."
- **Capitalization:** Sentence case for all UI labels, table headers, navigation items, and section headings (`Verified skills`, `Take technical interview`); title case only for product modules (`Coding Arena`, `Skill Graph`, `Resume Studio`).
- **Action Labels:** Specific verb-object phrases (`Analyze Resume`, `Start Interview`, `Defend Code`, `Verify Python`) rather than generic `Submit` or `OK`.
- **Sample Data Honesty:** Present realistic engineering student data (e.g., *Aarav Mehta*, B.Tech Computer Science, 2026) and clearly distinguish *Unverified* or *Needs Proof* states from *Verified* evidence.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
