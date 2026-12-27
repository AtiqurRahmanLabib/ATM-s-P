---
name: release-check
description: >-
  Run the Release Engineer production-readiness gate for Mahi's Portfolio before deploying
  or cutting a release. Use when preparing a milestone handoff, production build check,
  or deployment candidate.
---

# Release Readiness Check Skill

Run this checklist before any release or deployment. **Never commit, push, or deploy automatically without explicit user approval.**

## Steps

1. **Verify Static Gates & Security Hygiene**
   Run and record exact outputs:
   - `npm.cmd run lint` → expect 0 errors
   - `npm.cmd run typecheck` → expect 0 errors
   - `npm.cmd run build` → expect 0 errors and all expected static routes listed
   - `npm.cmd audit --omit=dev` → check for high/critical runtime vulnerabilities

2. **Verify Frontend-Only & Scope Constraints**
   - Confirm `src/app/api/` does **not** exist.
   - Confirm no database/ORM/auth packages exist in `package.json`.
   - Confirm no Tailwind Play CDN `<script>` tags exist in `src/`.
   - Confirm `docs/design/` is untouched.
   - Confirm no dead `#` placeholder links or unverified credentials/claims remain.

3. **Verify Independent Reviews Completed**
   Confirm independent review passes (per `docs/agents/REVIEW_WORKFLOW.md`) have resolved all `Critical` and `High` findings across:
   - Lead Engineer, Code, Security, UI/UX, Responsive, QA, Accessibility, Performance & SEO.

4. **Verify Manual Browser Checks (Report Clearly What Was Run vs. Still Manual)**
   - 6-viewport responsive sweep (`360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`).
   - Keyboard walkthrough + `SkipLink` + `MobileDrawer` Escape/focus trap + `prefers-reduced-motion`.
   - All 4 `/projects/[slug]` routes, invalid slug 404, global 404, filters, gallery, and contact form validation.
   - Lighthouse checks on the production build (Accessibility `>= 95`, Performance, Best Practices, SEO).

5. **Stop for Explicit User Approval**
   Output a concise **Go / No-Go** recommendation with exact evidence, open risks, and what remains manual. Wait for explicit user approval before running any `git commit`, `git push`, or deploy command.
