---
description: Core engineering guardrails, commands, and review rules for Mahi's Portfolio (frontend-only Next.js).
---

# Mahi's Portfolio — Agent Guidelines

Frontend-only Next.js 16 (App Router) + React 19 + TypeScript (`strict`) + Tailwind CSS v4. Zero backend, database, auth, or custom API routes.

## 1. Commands (exact)

| Goal | Command |
|------|---------|
| Dev server | `npm run dev` |
| Lint | `npm run lint` (ESLint, `eslint-config-next`) |
| Typecheck | `npm run typecheck` (`tsc --noEmit`, strict) |
| Production build | `npm run build` (`next build`) |
| Serve build locally | `npm run start` |

Verification order before review/release: `lint -> typecheck -> build` (add `npm audit` for the dependency gate). There is **no `npm test` script** — no test runner is installed; verification is via build output and manual/browser checks.

## 2. Layout & conventions

- **Path alias:** `@/*` maps to `./src/*` (`tsconfig.json`).
- **Entrypoints:** `src/app/layout.tsx` (root layout, fonts, metadata), `src/app/page.tsx` (home), `src/app/globals.css` (Tailwind `@theme inline` design tokens).
- **Fonts:** loaded via `next/font/google` in `layout.tsx` (Space Grotesk, Inter, JetBrains Mono with `monospace` fallback), self-hosted at build.
- **Styling:** compiled Tailwind, no Play CDN. Token values in `globals.css` match `docs/design/design-system.md` (29 colors verified). **Never edit `docs/design/`.**
- **Components:** Server Components by default. Only 4 client islands use `'use client'`: `MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`. Internal navigation via `next/link`. Class merging via `cn()` in `src/lib/cn.ts` (`clsx` + `tailwind-merge`).
- **Data:** typed static content in `src/data/*.ts`, interfaces in `src/types/`. Both hold only `.gitkeep` placeholders — most pages/components are not yet implemented; this is a foundation repo.
- **`next.config.ts`:** minimal; `output: "export"` + `images: { unoptimized: true }` are commented out (pending DEP-009) for static hosting.
- **Env:** no `.env` files or secrets; `.env*` is gitignored.

## 3. Review & safety gates (from `docs/agents/`)

- **No self-approval:** the implementer never approves their own code. Hand review to an independent subagent/pass and report findings verbatim.
- **Evidence required:** approvals cite `npm run lint`, `npm run typecheck`, `npm run build` output, inspected files, or browser checks — never assumptions.
- **Roles/workflow:** see `docs/agents/AGENT_ROLES.md` (9 reviewer roles) and `docs/agents/REVIEW_WORKFLOW.md` (change-to-reviewer matrix, finding format, human-in-the-loop).
- **Never automatically commit, push, deploy, or run destructive commands.** Present proposed git/deploy actions and wait for explicit user approval.

## 4. Key docs

Requirements: `docs/requirements/SRS.md`, `docs/requirements/PROJECT_BRIEF.md`
Architecture: `docs/architecture/FRONTEND_ARCHITECTURE.md`, `TECH_STACK.md`, `DECISION_LOG.md`
Component/design: `docs/architecture/COMPONENT_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `docs/design/design-system.md` (read-only)
QA: `docs/quality/TESTING_STRATEGY.md`, `docs/quality/ACCESSIBILITY_CHECKLIST.md`
On-demand skills: `.agents/skills/feature-review/SKILL.md`, `.agents/skills/release-check/SKILL.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
