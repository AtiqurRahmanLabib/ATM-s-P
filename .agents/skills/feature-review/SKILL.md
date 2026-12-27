---
name: feature-review
description: >-
  Run an independent multi-role code, design, QA, security, responsive, accessibility,
  and performance/SEO review after implementing a significant feature in Mahi's Portfolio.
  Use whenever a feature, page, interactive component, or config change is ready for review.
---

# Independent Feature Review Skill

Use this workflow after implementing any significant feature. **Never approve your own implementation** — always run review in a separate read-only subagent pass (`research` subagent) with concrete evidence.

## Steps

1. **Collect Verification Evidence First**
   Run checks and save exact exit codes/summaries:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run build`
   *(Note: on Windows PowerShell where `npm.ps1` may be blocked, run `npm.cmd run ...`.)*

2. **Identify Required Reviewer Roles**
   Check the Change-to-Reviewer Matrix in `docs/agents/REVIEW_WORKFLOW.md`:
   - Shared layout / UI primitives → Code, UI/UX, Accessibility, Responsive
   - Pages → Lead Engineer, UI/UX, Responsive, QA, Accessibility, Performance & SEO
   - Interactive islands (`MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`) → Code, QA, Accessibility, Security
   - Config / dependencies → Lead Engineer, Security, Release

3. **Launch Independent Reviewer Subagent(s)**
   Invoke a fresh read-only `research` subagent (never the same implementing turn) with:
   - Exact changed file paths and relevant `SRS.md` / `TASK_BREAKDOWN.md` IDs.
   - Reference docs to check (`docs/agents/AGENT_ROLES.md`, `docs/architecture/DESIGN_SYSTEM.md`, `docs/quality/ACCESSIBILITY_CHECKLIST.md`, `docs/quality/TESTING_STRATEGY.md`).
   - Exact lint/typecheck/build output captured in Step 1.
   - Instruction to return findings strictly using the table format in `docs/agents/REVIEW_WORKFLOW.md`: `Severity | Location | Issue | Evidence | Recommended Fix` and a clear verdict (`APPROVED` / `CHANGES_REQUESTED` / `BLOCKED`).

4. **Remediate Findings**
   - Fix every `Critical` and `High` finding (and agreed `Medium` findings).
   - Re-run Step 1 verification after fixes.
   - Re-run an independent reviewer pass to confirm resolution.

5. **Report to User (No Auto-Commit/Deploy)**
   Present a concise summary with:
   - Verification results (with evidence).
   - Reviewer verdict(s) and finding table.
   - Any deferred `Low`/`Info` items or open user decisions.
   - Ask for explicit approval before any `git commit`, `git push`, or deployment.
