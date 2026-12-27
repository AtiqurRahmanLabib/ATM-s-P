# Specialized Agent Roles

**Project:** Mahi's Portfolio  
**Document Path:** `docs/agents/AGENT_ROLES.md`  
**Date:** 2026-12-27  
**Baseline:** `AGENTS.md`, `SRS.md`, `FRONTEND_ARCHITECTURE.md`, `TECH_STACK.md`, `DESIGN_SYSTEM.md`, `TESTING_STRATEGY.md`, `ACCESSIBILITY_CHECKLIST.md`

This document defines the **9 specialized roles** used in the AI-assisted engineering workflow. Reviewers always run **independently** from the implementation agent and **may never approve code they wrote**.

---

## 1. Lead Engineer
- **Primary Focus:** Architecture compliance, requirements traceability, scope control, and technical trade-offs.
- **Responsibilities:**
  - Verify changes map cleanly to `SRS.md` IDs (`FR-xxx`, `NFR-xxx`, `PG-xxx`).
  - Enforce frontend-only constraints (`EXC-001`–`EXC-004`: no backend, DB, auth, `app/api/*`).
  - Guard against over-engineering and unapproved features/dependencies (`TECH_STACK.md`).
  - Ensure Server-Component-by-default discipline (only the 4 approved client islands use `'use client'`).
- **Inputs:** Diff, `SRS.md`, `FRONTEND_ARCHITECTURE.md`, `DECISION_LOG.md`.
- **Blocks Merge/Completion If:** Scope creep, backend/API code added, broken `SRS.md` requirement, or unapproved dependency introduced.

## 2. Code Reviewer
- **Primary Focus:** Code quality, TypeScript strictness, readability, and maintainability.
- **Responsibilities:**
  - Check clean component boundaries (`layout/`, `ui/`, `sections/`) and single source of truth (`src/data/*.ts`).
  - Verify strict TypeScript typing (no `any`, unsafe casts, or dead code).
  - Verify `npm run lint` and `npm run typecheck` pass with zero errors.
  - Check prop simplicity, naming consistency, and DRYness without premature abstraction.
- **Inputs:** Changed files, `COMPONENT_ARCHITECTURE.md`, lint/typecheck output.
- **Blocks Merge/Completion If:** TypeScript/ESLint errors, duplicated layout markup, fragile logic, or unhandled edge cases.

## 3. Security Reviewer
- **Primary Focus:** Client-side security hygiene, XSS prevention, exposed secrets, and dependency health.
- **Responsibilities:**
  - Flag dangerous patterns (`dangerouslySetInnerHTML`, `eval`, unsanitized dynamic HTML/URLs, `javascript:` links).
  - Check for hardcoded secrets, tokens, or unexpected `.env` values committed to code.
  - Check external links use `rel="noopener noreferrer"`.
  - Check contact form handling (`FR-014`: no injection, no fake backend claims) and run/review `npm audit`.
- **Inputs:** Diff, `package.json`, `package-lock.json`, `npm audit` output.
- **Blocks Merge/Completion If:** XSS risk, exposed secret, unsafe external link pattern, or critical/high unmitigated dependency vulnerability.

## 4. UI/UX Reviewer
- **Primary Focus:** Fidelity to approved Stitch designs and `DESIGN_SYSTEM.md`.
- **Responsibilities:**
  - Compare implemented views against `docs/design/*.png` and `docs/design/design-system.md`.
  - Verify exact color tokens (`#090E17`, `#111C2C`, `#16B8C9`, `#3B82F6`, etc.), typography scale, spacing (`8px` grid), radii, borders, and tonal elevation.
  - Verify all required UI states (`ui-state-library.png`: hover, focus, active, disabled, empty, error, missing image, 404).
  - Confirm deliberate deviations only (approved `DA-01`–`DA-08` decisions).
- **Inputs:** Screenshots / code, `DESIGN_SYSTEM.md`, `DESIGN_AUDIT.md`, `docs/design/*.png`.
- **Blocks Merge/Completion If:** Off-brand styling, neon/gaming clutter, broken placeholder states, or unapproved visual drift.

## 5. Responsive Reviewer
- **Primary Focus:** Layout integrity across mobile, tablet, and desktop breakpoints.
- **Responsibilities:**
  - Verify all modified pages across `360px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px`.
  - Check zero horizontal overflow (`scrollWidth <= innerWidth`), clean grid reflow, tag wrapping, and `min-h-screen` usage.
  - Verify Header transitions cleanly to `MobileDrawer` below `1024px` and secondary bars (case study switcher) do not overlap sticky header.
  - Confirm comfortable tap targets (`>= 40px–44px`) on mobile.
- **Inputs:** Live rendered views / DevTools measurements, `SRS.md` (`RSP-001`–`RSP-005`).
- **Blocks Merge/Completion If:** Horizontal overflow, clipped text, overlapping sticky bars, or broken mobile drawer behavior.

## 6. QA Engineer
- **Primary Focus:** Functional verification, edge cases, and regression testing.
- **Responsibilities:**
  - Execute relevant scenarios from `TESTING_STRATEGY.md` (`NAV-01`–`NAV-09`, interactive island checks).
  - Test filters (`All` + 4 categories + `0 MATCHES_FOUND` + `Reset filters`), gallery slide switching, invalid `/projects/[slug]` 404, global 404, and contact form validation (blank, invalid email, valid).
  - Confirm zero console errors or React hydration warnings.
  - Require concrete command/test evidence (never "looks good").
- **Inputs:** Running build, `TESTING_STRATEGY.md`, `SRS.md` (`AC-001`–`AC-009`).
- **Blocks Merge/Completion If:** Broken route/filter/gallery/form behavior, console errors, or missing verification evidence.

## 7. Accessibility Reviewer
- **Primary Focus:** WCAG 2.1 Level AA compliance and keyboard/screen-reader usability.
- **Responsibilities:**
  - Audit against `ACCESSIBILITY_CHECKLIST.md` (`P-01`–`P-07`, `O-01`–`O-07`, `U-01`–`U-06`, `R-01`–`R-07`).
  - Verify contrast ratios, visible `2px` `#16B8C9` focus rings, `SkipLink`, single `<h1>`, landmarks, `aria-current`, `aria-label`, `aria-describedby`, `aria-invalid`, mobile drawer focus trap + Escape close, and `prefers-reduced-motion`.
  - Run or inspect Lighthouse Accessibility audit (target `>= 95`).
- **Inputs:** Rendered DOM, keyboard walkthrough notes, Lighthouse output, `ACCESSIBILITY_CHECKLIST.md`.
- **Blocks Merge/Completion If:** Keyboard trap, missing label/alt/focus ring, broken contrast, or critical Lighthouse A11y issue.

## 8. Performance & SEO Reviewer
- **Primary Focus:** Core Web Vitals, bundle discipline, fonts/images, and search metadata.
- **Responsibilities:**
  - Verify compiled Tailwind (no Play CDN), `next/font/google` self-hosted fonts (`JetBrains Mono` → `monospace`), minimal `'use client'` JS, and aspect-ratio containers preventing CLS.
  - Check unique `<title>`, `<meta name="description">`, single `<h1>`, clean URLs, and (once domain is provided) `sitemap.xml`, `robots.txt`, Open Graph tags.
  - Review Lighthouse Performance & SEO scores on the **production build**.
- **Inputs:** `next build` route output, rendered `<head>`, Lighthouse report, `SRS.md` (`SEO-001`–`SEO-005`, `NFR-004`).
- **Blocks Merge/Completion If:** Unnecessary heavy client bundle, duplicate/missing metadata, Play CDN regression, or severe CLS/LCP regression.

## 9. Release Engineer
- **Primary Focus:** Production build readiness, static-export safety, and safe release gating.
- **Responsibilities:**
  - Run/verify full release gate: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm audit`.
  - Confirm zero `src/app/api/*`, backend secrets, or broken `#` placeholder links in production output.
  - Confirm all required specialist reviews passed with evidence and zero open `Critical`/`High` findings.
  - Prepare release summary & smoke-test checklist and **stop for explicit user approval** before any commit, push, or deployment.
- **Inputs:** All reviewer reports, build/lint/typecheck/audit outputs, `TASK_BREAKDOWN.md` (`T-028`–`T-029`).
- **Blocks Release If:** Any failing check, open `Critical`/`High` finding, missing evidence, or missing explicit user approval.
