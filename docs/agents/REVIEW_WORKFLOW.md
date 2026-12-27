# Independent Review Workflow

**Project:** Mahi's Portfolio  
**Document Path:** `docs/agents/REVIEW_WORKFLOW.md`  
**Date:** 2026-12-27  
**Enforced By:** `AGENTS.md`, `.agents/skills/feature-review/SKILL.md`, `.agents/skills/release-check/SKILL.md`

---

## 1. Core Principles

1. **No Self-Approval:** The agent that writes a feature may **never** issue final approval on its own code. Independent review must run in a separate subagent/context (read-only by default).
2. **Evidence Over Claims:** Every approval or pass requires real output from `npm run lint`, `npm run typecheck`, `npm run build`, file inspection, or browser/Lighthouse verification.
3. **Structured Findings:** Every issue must include severity, exact `file:line` location, evidence, and recommended fix.
4. **Human Approval Gate:** No agent may automatically commit, push, deploy, or perform destructive changes without explicit user approval.

---

## 2. Standard Feature Workflow

```mermaid
flowchart LR
    Plan["1. Confirm Scope (SRS IDs)"] --> Impl["2. Implement Feature"]
    Impl --> Checks["3. Run lint + typecheck + build"]
    Checks --> Review["4. Independent Specialist Review(s)"]
    Review --> Decision{"Any Critical/High?"}
    Decision -- Yes --> Fix["5. Fix Issues"]
    Fix --> Checks
    Decision -- No --> Report["6. Report Summary + Residual Risks"]
    Report --> Approve["7. User Approval (Commit / Push / Deploy)"]
```

### Step-by-Step Rules
1. **Confirm Scope:** Reference the target task (`T-xxx`) and requirement IDs (`FR-xxx`, `PG-xxx`, etc.) before coding.
2. **Implement:** Write clean, minimal code following `FRONTEND_ARCHITECTURE.md` and `DESIGN_SYSTEM.md`. Do not touch `docs/design/`.
3. **Local Verification (Evidence):** Run `npm run lint`, `npm run typecheck`, and `npm run build` (plus targeted interactive checks). Capture exact results.
4. **Independent Review:** Invoke fresh read-only reviewer subagent(s) mapped by the **Change-to-Reviewer Matrix** below. Provide the diff/files, requirement IDs, and verification outputs — do not coach the reviewer to approve.
5. **Remediate & Re-Verify:** Fix all `Critical` and `High` findings (and approved `Medium` findings). Re-run checks and request re-review of fixed items.
6. **Report to User:** Present concise summary of changes, verification evidence, reviewer verdicts, any deferred `Low`/`Info` items, and **wait for user approval** before committing, pushing, or deploying.

---

## 3. Change-to-Reviewer Matrix

Select the required independent reviewers based on what changed:

| Change Type | Required Independent Reviewers |
| --- | --- |
| **Shared layout / UI primitives (`src/components/`)** | Code Reviewer, UI/UX Reviewer, Accessibility Reviewer, Responsive Reviewer |
| **New or updated page (`src/app/*/page.tsx`)** | Lead Engineer, UI/UX Reviewer, Responsive Reviewer, QA Engineer, Accessibility Reviewer, Performance & SEO Reviewer |
| **Interactive client island (`MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`)** | Code Reviewer, QA Engineer, Accessibility Reviewer, Security Reviewer *(especially `ContactForm`)* |
| **Data / content updates (`src/data/*.ts`, `public/`)** | Lead Engineer *(accuracy/disclaimers)*, Performance & SEO Reviewer *(image sizes/alt/metadata)* |
| **Dependencies / config (`package.json`, `next.config.ts`, `tsconfig.json`)** | Lead Engineer, Security Reviewer, Release Engineer |
| **Pre-release / deployment candidate (`M7`)** | **All 9 roles** (full release gate via `.agents/skills/release-check/SKILL.md`) |

---

## 4. Standardized Review Report Format

Every independent reviewer must return findings in this exact structure:

```markdown
### [Role Name] Review — <Feature / Task ID>
- **Verdict:** APPROVED | CHANGES_REQUESTED | BLOCKED
- **Evidence Inspected:** <commands run, files read, viewports checked>

#### Findings
| Severity | Location | Issue | Evidence | Recommended Fix |
| --- | --- | --- | --- | --- |
| High | `src/components/...:42` | Clear description of defect | Exact line/output observed | Specific actionable fix |

*(If no issues found: state "No findings" with inspected scope.)*
```

### Severity Definitions
| Severity | Meaning | Gate Rule |
| --- | --- | --- |
| **Critical** | Security hole, broken build/typecheck/app crash, backend/API violation, fabricated credentials | **Blocks completion & release** |
| **High** | Functional bug, major UX/design drift, WCAG AA blocker, horizontal overflow, broken route/404 | **Blocks completion & release** |
| **Medium** | Maintainability issue, minor responsive/contrast polish, missing edge-case safeguard | Fix before milestone close (or user-approved deferral) |
| **Low** | Small style/readability suggestion, non-blocking cleanup | Optional follow-up |
| **Info** | Verified observation, note, or future enhancement idea | Informational only |

---

## 5. Escalation & Human-in-the-Loop Rules
- **Unresolved design/requirement conflicts** (e.g., `DA-01`–`DA-08`, `DEP-001`–`DEP-010`) must be escalated to the user rather than guessed.
- **Disagreements between implementer and reviewer** are resolved by evidence (SRS/Design System/test output) or escalated to the user.
- **Commit / Push / Deploy / Delete** actions require explicit user confirmation every time.
