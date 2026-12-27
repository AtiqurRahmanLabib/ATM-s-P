# Project Roadmap

**Project:** Mahi's Portfolio  
**Document Path:** `docs/project-management/PROJECT_ROADMAP.md`  
**Date:** 2026-12-27  
**Baseline:** `SRS.md`, `FRONTEND_ARCHITECTURE.md`, `TECH_STACK.md`, `DESIGN_SYSTEM.md`, `COMPONENT_ARCHITECTURE.md`, `DESIGN_AUDIT.md`  
**Scheduling Note:** No calendar dates or deadlines are invented. Milestones are sequenced strictly by technical dependency and readiness gates.

---

## 1. Milestone Overview

| Milestone | Name | Objective | Exit Gate | Related Tasks |
| --- | --- | --- | --- | --- |
| **M0** | **Sign-Off & Asset Collection** | Resolve open branding, footer, contact-form, and media decisions so implementation has zero blockers. | `DEP-001`–`DEP-010` answered (or explicitly deferred with approved fallbacks). | `T-001`–`T-003` |
| **M1** | **Repository & Next.js Foundation** | Initialize Git, Next.js App Router, TypeScript (`strict`), Tailwind CSS, ESLint, and folder structure. | Clean `next build`, `tsc --noEmit`, `eslint` pass on empty shell. | `T-004`–`T-006` |
| **M2** | **Design System & Data Layer** | Implement all 29 color tokens, fonts (`next/font/google`), motion/reduced-motion CSS, shared types, and typed `src/data/*.ts` content modules. | Tokens verified; `JetBrains Mono` → `monospace`; zero TypeScript errors across all data files. | `T-007`–`T-009` |
| **M3** | **Shared Layout & UI Primitives** | Build single-source-of-truth Header, MobileDrawer, Footer, Breadcrumb, SkipLink, Container, Button, Card, Badge, SectionHeader, MediaFrame, and EmptyState. | Shared shell renders identically across stub routes; drawer keyboard/Escape works. | `T-010`–`T-014` |
| **M4** | **Core Content Pages** | Implement `/`, `/about`, `/skills`, `/experience`, and `/services` using real components and typed static data. | Visual parity vs. desktop PNGs; CSL Academy disclaimer exact; zero hardcoded placeholders leaking as broken links. | `T-015`–`T-019` |
| **M5** | **Interactive Features & Contact** | Implement `/projects` (filter + empty state), `/projects/[slug]` (4 static case studies + gallery + 404), `/contact` (validation + approved frontend-only submit), and global `not-found.tsx`/`error.tsx`. | All 4 client islands work smoothly; unknown slug hits 404; no fake backend delivery claims. | `T-020`–`T-023` |
| **M6** | **Responsive, SEO & Accessibility Hardening** | Verify `360px`–`1440px` layouts, add per-page metadata (`generateMetadata`), optional `sitemap.ts`/`robots.ts`, `prefers-reduced-motion`, focus traps, and contrast audit. | Zero horizontal overflow; `A11Y-001`–`A11Y-008` and `SEO-001`–`SEO-005` pass. | `T-024`–`T-026` |
| **M7** | **QA, Production Build & Deployment** | Execute full acceptance checklist (`AC-001`–`AC-009`), final content/media swap (if supplied), deploy to approved static host, and run live smoke test. | Zero console/build errors; all `AC-001`–`AC-009` signed off; live URL verified. | `T-027`–`T-029` |

---

## 2. Critical Path & Implementation Order

```mermaid
flowchart LR
    M0["M0: Approvals (T-001..T-003)"] --> M1["M1: Setup (T-004..T-006)"]
    M1 --> M2["M2: Tokens & Data (T-007..T-009)"]
    M2 --> M3["M3: Layout & UI (T-010..T-014)"]
    M3 --> M4["M4: Static Pages (T-015..T-019)"]
    M3 --> M5["M5: Interactive & 404 (T-020..T-023)"]
    M4 --> M6["M6: Responsive, SEO & A11y (T-024..T-026)"]
    M5 --> M6
    M6 --> M7["M7: QA & Deploy (T-027..T-029)"]
```

### Critical Path (Blocking Chain)
`T-001` (branding, footer, contact-form decisions) → `T-004` (Git & Next.js scaffold) → `T-007` (Tailwind tokens & fonts) → `T-009` (typed data modules) → `T-010`–`T-013` (shell & UI primitives) → `T-020`–`T-022` (projects, case studies, contact form) → `T-024`–`T-026` (responsive/SEO/a11y) → `T-027`–`T-029` (QA & deployment).

### Non-Blocking / Parallelizable Work
- **`T-002` / `T-003` (final portrait, screenshots, CV PDF, custom domain):** Can arrive after scaffolding or even right before `M7` deployment because `MediaFrame`, `site.cvPath`, and `metadataBase` are designed to accept them via `src/data/` and `public/` with zero layout refactor.
- **`M4` pages (`T-015`–`T-019`):** Independent of each other once `M3` completes.
- **`M5` features (`T-020`/`T-021`, `T-022`, `T-023`):** Can be built in parallel with `M4` once `M3` completes.

---

## 3. Scope Guardrails & Release Readiness

- **Strictly frontend-only Next.js:** No milestone introduces backend servers, databases, ORM, authentication, or `app/api/*` routes (`EXC-001`–`EXC-004`).
- **Placeholder safety:** If final email/social links/portrait/screenshots/CV PDF are still pending at `M7`, production ships only with honest, approved non-broken states (`FR-016`, `FR-017`)—never broken `#` anchors or fake backend claims.
- **Definition of Done (Global):** A task is complete only when code/docs match `SRS.md` and `DESIGN_SYSTEM.md`, pass TypeScript (`tsc --noEmit`), ESLint, and manual/browser checks listed in `TASK_BREAKDOWN.md`.
