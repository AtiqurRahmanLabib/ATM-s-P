---
description: Core engineering guardrails, architecture constraints, and independent review rules for Mahi's Portfolio (frontend-only Next.js).
---

# Mahi's Portfolio — Engineering & Agent Rules

These rules apply to all agents working in this repository.

## 1. Non-Negotiable Architecture Constraints
- **Frontend-only Next.js (App Router) + TypeScript (`strict: true`) + Tailwind CSS.**
- **Prohibited:** No backend server, no database/ORM, no authentication/accounts, no custom API routes (`src/app/api/*`), no Tailwind Play CDN.
- **Dependency discipline:** Do not install packages beyond approved stack (`docs/architecture/TECH_STACK.md`) without explicit user approval.
- **Source preservation:** Never modify, move, or delete original files in `docs/design/`.
- **Data honesty:** Never invent personal contact details, URLs, testimonials, metrics, or vendor certifications. Keep CSL Academy courses explicitly labeled as completed online training courses.

## 2. Independent Review & No Self-Approval
- **Every significant feature requires independent review** by separate role-scoped reviewer(s) before it is considered complete (see `docs/agents/AGENT_ROLES.md` and `docs/agents/REVIEW_WORKFLOW.md`).
- **Never approve your own implementation.** When acting as an implementer, hand off review to an independent subagent/pass and report its findings verbatim.
- **Evidence required:** Reviews and release claims must cite actual command output (`npm run lint`, `npm run typecheck`, `npm run build`), inspected files, or browser checks — never assumptions.
- **Finding format:** Every review finding must state **Severity** (`Critical` | `High` | `Medium` | `Low` | `Info`), **Location** (`file:line`), **Issue**, **Evidence**, and **Recommended Fix**.

## 3. Approval Gates (Safety Rules)
- **Never automatically commit, push, deploy, or run destructive commands** (e.g., deleting files, force-pushing, resetting git history) without explicit approval from the user.
- Present proposed git/deploy actions clearly and wait for confirmation.

## 4. Reference Documentation
- Requirements: `docs/requirements/SRS.md`, `docs/requirements/PROJECT_BRIEF.md`
- Architecture & Stack: `docs/architecture/FRONTEND_ARCHITECTURE.md`, `docs/architecture/TECH_STACK.md`, `docs/architecture/DECISION_LOG.md`
- Design System: `docs/architecture/DESIGN_SYSTEM.md`, `docs/architecture/COMPONENT_ARCHITECTURE.md`, `docs/design/design-system.md`
- QA & Accessibility: `docs/quality/TESTING_STRATEGY.md`, `docs/quality/ACCESSIBILITY_CHECKLIST.md`
- Agent Workflow: `docs/agents/AGENT_ROLES.md`, `docs/agents/REVIEW_WORKFLOW.md`
- On-Demand Skills: `.agents/skills/feature-review/SKILL.md`, `.agents/skills/release-check/SKILL.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
