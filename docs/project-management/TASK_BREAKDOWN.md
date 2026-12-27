# Task Breakdown

**Project:** Mahi's Portfolio  
**Document Path:** `docs/project-management/TASK_BREAKDOWN.md`  
**Date:** 2026-12-27  
**Baseline:** `SRS.md`, `PROJECT_ROADMAP.md`, `COMPONENT_ARCHITECTURE.md`, `TECH_STACK.md`  
**Note:** No deadlines invented. No coding started.

---

## M0 — Sign-Off & Asset Collection

### `T-001` — Resolve Core Design & Architecture Approvals
- **Description:** Confirm display name/monogram (`Atikur Rahman / AR` vs. `Mahi`), canonical footer (4-col vs. 3-col), eyebrow numbering (`01 //` vs. unnumbered), Home hero monitor card, `/contact` frontend-only mode, icon choice (`lucide-react` vs. Material Symbols), and form border/error shade tweaks.
- **Related Requirement IDs:** `DEP-001`–`DEP-004`, `DEP-006`, `DEP-010`, `DA-01`–`DA-04`, `DA-06`, `DA-08`, `Q-10`
- **Dependencies:** None
- **Priority:** Critical (P0)
- **Expected Deliverable:** Approved decisions recorded in `docs/architecture/DECISION_LOG.md` / `docs/requirements/SRS.md`.
- **Acceptance Criteria:** Zero conflicting UI specifications remain before scaffolding UI.
- **Testing Requirements:** Manual stakeholder sign-off check.

### `T-002` — Collect Real Contact Info, Credentials Verification & Hosting Target
- **Description:** Gather email, optional phone, GitHub URL, LinkedIn URL, exact Shohoz.com internship dates, copyright year, hosting target, and custom domain (if any).
- **Related Requirement IDs:** `DEP-005`, `DEP-008`, `DEP-009`, `FR-016`, `SEO-004`
- **Dependencies:** None
- **Priority:** High (P1) — non-blocking for `M1`–`M5`
- **Expected Deliverable:** Verified values list ready for `src/data/site.ts` and `next.config.ts`.
- **Acceptance Criteria:** Every supplied link/email is verified; omitted fields explicitly marked `null`/hidden.
- **Testing Requirements:** Link validation check for URLs and email format.

### `T-003` — Collect Media Assets & Optional CV PDF
- **Description:** Obtain portrait photo, lab screenshots (4 project cards + 12 gallery slides), optional CV PDF, and confirm SVG fallback diagrams if screenshots remain pending.
- **Related Requirement IDs:** `DEP-007`, `FR-011`, `FR-017`, `DA-05`, `DA-07`
- **Dependencies:** None
- **Priority:** Medium (P2) — non-blocking until `M7`
- **Expected Deliverable:** Optimized `.webp`/`.png` assets in `public/images/` and optional `public/cv/*.pdf`.
- **Acceptance Criteria:** Assets match required aspect ratios and load cleanly without broken paths.
- **Testing Requirements:** Visual quality, file size, and `alt` text review.

---

## M1 — Repository & Next.js Foundation

### `T-004` — Initialize Git & Scaffold Next.js App Router Project
- **Description:** Initialize `.git`, `.gitignore`, scaffold Next.js (latest stable, App Router, TypeScript `strict: true`, Tailwind CSS, ESLint, `src/` directory, `@/*` alias). Remove any default starter boilerplate. Ensure zero backend/API/DB packages.
- **Related Requirement IDs:** `CON-001`, `EXC-001`–`EXC-004`, `NFR-001`, `NFR-009`
- **Dependencies:** `T-001`
- **Priority:** Critical (P0)
- **Expected Deliverable:** Working Next.js repo with `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, clean `src/` tree.
- **Acceptance Criteria:** `npm run lint`, `npx tsc --noEmit`, and `npm run build` succeed with zero errors; no `src/app/api/` exists.
- **Testing Requirements:** Run lint, typecheck, and build commands.

### `T-005` — Install Lean Utility Dependencies
- **Description:** Install only approved minimal packages (`lucide-react`, `clsx`, `tailwind-merge`, and optionally `@radix-ui/react-dialog` for accessible `MobileDrawer`). Create `src/lib/cn.ts`.
- **Related Requirement IDs:** `NFR-004`, `NFR-006`, `ADR-005`, `ADR-006`
- **Dependencies:** `T-004`
- **Priority:** High (P1)
- **Expected Deliverable:** Lean `package.json` matching `TECH_STACK.md`; `src/lib/cn.ts`.
- **Acceptance Criteria:** Zero unapproved runtime packages (no `framer-motion`, `zod`, `react-hook-form`, `zustand`, backend SDKs).
- **Testing Requirements:** Inspect `package.json` and run `npm run build`.

### `T-006` — Create Directory Skeleton & Root `README.md`
- **Description:** Create `src/components/{layout,ui,sections}`, `src/data`, `src/types`, `public/{images/profile,images/projects,cv}`, and concise project `README.md` documenting local commands and frontend-only scope.
- **Related Requirement IDs:** `NFR-006`, `CON-002`
- **Dependencies:** `T-004`
- **Priority:** Medium (P2)
- **Expected Deliverable:** Folder structure matching `FRONTEND_ARCHITECTURE.md` + `README.md`.
- **Acceptance Criteria:** Structure matches documented architecture; `docs/` remains intact and untouched.
- **Testing Requirements:** Manual tree inspection.

---

## M2 — Design System & Data Layer

### `T-007` — Configure Design Tokens, Fonts & `globals.css`
- **Description:** Port all 29 color tokens, typography scale (`-mobile` counterparts), `8px` spacing scale, border radii, and motion durations into Tailwind config/`globals.css`. Configure `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono` with **`monospace`** fallback). Add `prefers-reduced-motion` reset.
- **Related Requirement IDs:** `NFR-002`, `NFR-003`, `NFR-005`, `A11Y-006`
- **Dependencies:** `T-004`, `T-001`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/app/globals.css`, font setup in `src/app/layout.tsx`, verified Tailwind theme tokens.
- **Acceptance Criteria:** Zero Tailwind Play CDN references; `JetBrains Mono` falls back to `monospace`; dark surface `#090E17` and text `#F8FAFC` apply globally.
- **Testing Requirements:** Verify computed font families and token colors in DevTools + check reduced-motion toggle.

### `T-008` — Define Shared TypeScript Interfaces
- **Description:** Create `src/types/portfolio.ts` covering `SiteProfile`, `NavItem`, `Project`, `ProjectCategory`, `GallerySlide`, `SkillCategory`, `ExperienceItem`, `ServiceItem`, `EducationItem`, `TrainingCourse`, `LearningTrack`.
- **Related Requirement IDs:** `FR-018`, `NFR-006`, `ADR-002`
- **Dependencies:** `T-004`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/types/portfolio.ts`.
- **Acceptance Criteria:** `strict: true` compiles cleanly with zero `any` types.
- **Testing Requirements:** `npx tsc --noEmit`.

### `T-009` — Populate Typed Static Data Modules (`src/data/*.ts`)
- **Description:** Create `site.ts`, `about.ts`, `skills.ts`, `experience.ts`, `projects.ts` (4 labs + 3 gallery slides each), and `services.ts` (7 home teasers, 10 services, 4-step process) strictly from verified prototype content. Keep missing contact/media/CV as `null`/explicit pending flags.
- **Related Requirement IDs:** `FR-015`, `FR-016`, `FR-017`, `FR-018`, `EXC-006`
- **Dependencies:** `T-008`, `T-001` (`T-002`/`T-003` merged when available)
- **Priority:** Critical (P0)
- **Expected Deliverable:** 6 typed data files under `src/data/`.
- **Acceptance Criteria:** Zero invented personal details or `#` placeholder links; CSL Academy courses explicitly carry online-training disclaimer; `cvPath` is `null` until PDF exists.
- **Testing Requirements:** `npx tsc --noEmit` + content diff against prototypes.

---

## M3 — Shared Layout & UI Primitives

### `T-010` — Build Layout Primitives (`Container`, `SkipLink`, `Breadcrumb`)
- **Description:** Implement centered `max-w-7xl` `Container`, keyboard `SkipLink` targeting `#main-content`, and accessible `Breadcrumb` trail.
- **Related Requirement IDs:** `FR-006`, `RSP-001`–`RSP-003`, `A11Y-003`, `A11Y-007`
- **Dependencies:** `T-007`, `T-005`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/components/layout/{Container,SkipLink,Breadcrumb}.tsx`.
- **Acceptance Criteria:** `SkipLink` appears on first `Tab` press and jumps focus to `<main id="main-content">`; `Breadcrumb` renders `aria-label="Breadcrumb"`.
- **Testing Requirements:** Keyboard tab test + responsive check (`360px`–`1280px`).

### `T-011` — Build Global `Header` & Accessible `MobileDrawer`
- **Description:** Implement sticky `h-16` header with monogram mark, 6 nav links (`aria-current="page"`), `Contact Me` CTA, and slide-out `MobileDrawer` (`'use client'`) supporting Escape, backdrop click, route-change close, focus trap, `aria-expanded`, and body scroll lock.
- **Related Requirement IDs:** `FR-002`, `FR-003`, `FR-004`, `RSP-001`–`RSP-003`, `A11Y-004`, `A11Y-005`, `A11Y-008`
- **Dependencies:** `T-007`, `T-009`, `T-010`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/components/layout/{Header,MobileDrawer}.tsx`.
- **Acceptance Criteria:** Inline nav on `>= 1024px`, compact bar + drawer `< 1024px`; active link clearly marked; keyboard/Escape verified.
- **Testing Requirements:** Keyboard navigation, focus trap, resize transition tests (`390px`, `768px`, `1024px`, `1280px`).

### `T-012` — Build Canonical Global `Footer`
- **Description:** Implement the single approved footer variant (`DA-01`) with brand summary, sitemap links, contact/location info, copyright, and non-broken social link states (`FR-016`).
- **Related Requirement IDs:** `FR-005`, `FR-016`, `NFR-008`
- **Dependencies:** `T-001`, `T-009`, `T-010`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/components/layout/Footer.tsx`.
- **Acceptance Criteria:** Identical single footer rendered across all pages; zero dead `#` links; external links use `rel="noopener noreferrer"`.
- **Testing Requirements:** Cross-page visual inspection + mobile stacking check.

### `T-013` — Build Core UI Primitives (`Button`, `Card`, `Badge`, `SectionHeader`)
- **Description:** Implement reusable design-system components matching `ui-state-library.png` variants, focus rings, hover borders, and unified eyebrow convention (`DA-03`).
- **Related Requirement IDs:** `NFR-002`, `NFR-005`, `NFR-006`, `A11Y-004`
- **Dependencies:** `T-005`, `T-007`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/components/ui/{Button,Card,Badge,SectionHeader}.tsx`.
- **Acceptance Criteria:** All variants (default, hover, focus, disabled) match `DESIGN_SYSTEM.md`; mobile heading sizes scale down cleanly.
- **Testing Requirements:** Visual check against `ui-state-library.png` + keyboard focus check.

### `T-014` — Build `MediaFrame` & `EmptyState` Components
- **Description:** Implement `MediaFrame` (real image when `src` provided, honest labeled placeholder frame when `null`) and `EmptyState` (used by filter empty state, project 404, global 404).
- **Related Requirement IDs:** `FR-008`, `FR-010`, `FR-011`, `SEO-005`
- **Dependencies:** `T-013`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/components/ui/{MediaFrame,EmptyState}.tsx`.
- **Acceptance Criteria:** Zero broken `<img>` tags when images are `null`; stable `aspect-*` prevents CLS.
- **Testing Requirements:** Render test with both `src={null}` and sample valid image path.

---

## M4 — Core Content Pages

### `T-015` — Implement Home Page (`/`) & `TopologyMonitor`
- **Description:** Build hero (`Explore My Projects`, `Contact Me`, approved `TopologyMonitor` per `DA-04`), 6 Quick Profile Metrics, About teaser, 6 Core Capabilities, 4 Featured Projects, Experience teaser, 7 Services teaser cards, and Contact CTA.
- **Related Requirement IDs:** `PG-001`, `FR-001`, `FR-017`
- **Dependencies:** `T-009`, `T-011`–`T-014`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/app/page.tsx`, `src/components/sections/home/TopologyMonitor.tsx`.
- **Acceptance Criteria:** Single `<h1>`; matches `home.png` hierarchy; all CTAs route cleanly; `min-h-screen` used.
- **Testing Requirements:** Desktop (`1280px`), tablet (`768px`), mobile (`390px`) visual check.

### `T-016` — Implement About Page (`/about`)
- **Description:** Build breadcrumb, Professional Background, Profile Summary card (portrait `MediaFrame`), 6 focus areas, Education Timeline, Completed Training Courses (with explicit CSL Academy disclaimer), 4 Currently Learning tracks, Career Direction, CTAs.
- **Related Requirement IDs:** `PG-002`, `FR-006`, `FR-015`
- **Dependencies:** `T-009`, `T-010`–`T-014`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/app/about/page.tsx`.
- **Acceptance Criteria:** Disclaimer clearly separates online training from official certifications; single `<h1>`; matches `about.png`.
- **Testing Requirements:** Content accuracy & responsive layout check.

### `T-017` — Implement Technical Skills Page (`/skills`)
- **Description:** Build breadcrumb, 8 Core Skill Categories, 4 Ongoing Technical Study cards, 6 Professional Skills, Contact CTA.
- **Related Requirement IDs:** `PG-003`, `FR-006`, `FR-015`
- **Dependencies:** `T-009`, `T-010`–`T-014`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/app/skills/page.tsx`.
- **Acceptance Criteria:** Clear separation between core skills and ongoing study; single `<h1>`; matches `skills.png`.
- **Testing Requirements:** Tag wrapping check at `360px` & visual parity at `1280px`.

### `T-018` — Implement Experience Page (`/experience`)
- **Description:** Build breadcrumb, Shohoz.com IT Support Intern timeline card (6 responsibilities), 4 Practical Work areas, Academic-to-Live narrative, 4 Next Focus tags, CTAs.
- **Related Requirement IDs:** `PG-004`, `FR-006`
- **Dependencies:** `T-009`, `T-010`–`T-014`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/app/experience/page.tsx`.
- **Acceptance Criteria:** Confirmed dates/details match `src/data/experience.ts`; single `<h1>`; matches `experience.png`.
- **Testing Requirements:** Responsive check + visual parity vs. `experience.png`.

### `T-019` — Implement Services Page (`/services`)
- **Description:** Build breadcrumb, 10 Technical Services cards, 4 Preferred Technical Areas, 4-step How I Work process, Contact CTA.
- **Related Requirement IDs:** `PG-007`, `FR-006`
- **Dependencies:** `T-009`, `T-010`–`T-014`
- **Priority:** High (P1)
- **Expected Deliverable:** `src/app/services/page.tsx`.
- **Acceptance Criteria:** All 10 services and 4 workflow steps render accurately; clean mobile grid reflow.
- **Testing Requirements:** Visual check at `390px`, `768px`, `1280px`.

---

## M5 — Interactive Features, Contact & Error Pages

### `T-020` — Implement Projects Listing (`/projects`) & `ProjectFilterGrid`
- **Description:** Build `ProjectDiagram`, `ProjectCard`, and client-side `ProjectFilterGrid` with 5 category filter buttons, live lab count, `0 MATCHES_FOUND` empty state, and `Reset filters`.
- **Related Requirement IDs:** `PG-005`, `FR-007`, `FR-008`, `AC-003`
- **Dependencies:** `T-009`, `T-010`–`T-014`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/app/projects/page.tsx`, `src/components/sections/projects/{ProjectDiagram,ProjectCard,ProjectFilterGrid}.tsx`.
- **Acceptance Criteria:** Every filter updates cards + count cleanly; empty state + reset work; cards link to `/projects/[slug]`.
- **Testing Requirements:** Interactive click & keyboard tests across all 5 filters + reset flow.

### `T-021` — Implement Case Study Routes (`/projects/[slug]`) & `CaseStudyGallery`
- **Description:** Build static case study route (`generateStaticParams`, `dynamicParams = false`), `generateMetadata`, secondary switcher bar (responsive scroll/offset below `h-16`), all case study sections, interactive 3-slide `CaseStudyGallery`, prev/next navigation, and `projects/[slug]/not-found.tsx`.
- **Related Requirement IDs:** `PG-006`, `FR-009`, `FR-010`, `FR-011`, `RSP-004`, `AC-004`
- **Dependencies:** `T-020`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/app/projects/[slug]/{page,not-found}.tsx`, `src/components/sections/projects/CaseStudyGallery.tsx`.
- **Acceptance Criteria:** All 4 slugs build statically; gallery switches slides via click/keyboard; invalid slug renders `Case Study Not Found`; switcher bar never overlaps sticky header.
- **Testing Requirements:** Test all 4 valid slugs, 1 invalid slug, gallery slide switching, and `360px` horizontal overflow check.

### `T-022` — Implement Contact Page (`/contact`), Validation & `ContactForm`
- **Description:** Build contact info cards (with safe pending states for missing fields), pure validator `src/lib/validation.ts`, accessible 5-field `ContactForm` (`aria-invalid`, `aria-describedby`, summary banner), Areas of Interest, and Base Location (`UTC+6`). Wire approved frontend-only submission mode (`DA-06`).
- **Related Requirement IDs:** `PG-008`, `FR-012`, `FR-013`, `FR-014`, `FR-016`, `A11Y-002`, `AC-005`
- **Dependencies:** `T-001`, `T-009`, `T-010`–`T-014`
- **Priority:** Critical (P0)
- **Expected Deliverable:** `src/app/contact/page.tsx`, `src/components/sections/contact/ContactForm.tsx`, `src/lib/validation.ts`.
- **Acceptance Criteria:** Invalid submit blocks and displays accessible errors; valid submit runs approved client-only action with zero fake backend delivery claim; empty inputs meet clear boundary contrast (`DA-08`).
- **Testing Requirements:** Unit/manual test blank submit, bad email, missing select, valid submit, and screen-reader/label associations.

### `T-023` — Implement Global `not-found.tsx` & `error.tsx`
- **Description:** Build branded global 404 page and safe client error boundary using `EmptyState`.
- **Related Requirement IDs:** `PG-009`, `AC-004`
- **Dependencies:** `T-014`
- **Priority:** Medium (P2)
- **Expected Deliverable:** `src/app/{not-found,error}.tsx`.
- **Acceptance Criteria:** Unknown top-level route shows branded 404 with `/` and `/projects` actions; `error.tsx` hides stack traces and offers reset.
- **Testing Requirements:** Navigate to `/non-existent-route` and verify layout/links.

---

## M6 — Responsive, SEO & Accessibility Hardening

### `T-024` — Cross-Viewport Responsive Sweep
- **Description:** Audit and polish all 8 pages + 404 at `360px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px`. Fix any overflow, cramped tags, sticky-bar overlap, or drawer height issues.
- **Related Requirement IDs:** `RSP-001`–`RSP-005`, `AC-007`
- **Dependencies:** `T-015`–`T-023`
- **Priority:** Critical (P0)
- **Expected Deliverable:** Zero-overflow responsive polish across all breakpoints.
- **Acceptance Criteria:** Zero horizontal scrollbars (`scrollWidth <= innerWidth`) across every route and breakpoint.
- **Testing Requirements:** Browser DevTools viewport sweep across all 6 widths.

### `T-025` — SEO Metadata, Heading Audit & Conditional Sitemap/Robots
- **Description:** Verify unique `<title>`, meta description, and single `<h1>` per page. Add `src/app/sitemap.ts`, `src/app/robots.ts`, `metadataBase`, and Open Graph tags once domain/OG image are confirmed (`T-002`).
- **Related Requirement IDs:** `SEO-001`–`SEO-005`, `AC-009`
- **Dependencies:** `T-015`–`T-023` (`T-002` for domain-specific items)
- **Priority:** High (P1)
- **Expected Deliverable:** Complete metadata across all routes (+ conditional crawl files).
- **Acceptance Criteria:** Every page renders unique `<title>`, `<meta name="description">`, and exactly one `<h1>`.
- **Testing Requirements:** Inspect rendered `<head>` HTML across all built pages.

### `T-026` — Accessibility Audit & Reduced-Motion Verification
- **Description:** Test keyboard-only navigation across header, drawer, filters, gallery, and contact form; verify focus rings, `SkipLink`, `aria-label`, `aria-current`, `aria-describedby`, contrast, and `prefers-reduced-motion`.
- **Related Requirement IDs:** `A11Y-001`–`A11Y-008`, `AC-009`
- **Dependencies:** `T-024`
- **Priority:** Critical (P0)
- **Expected Deliverable:** Accessibility fixes verified with zero critical/serious defects.
- **Acceptance Criteria:** Full site operable by keyboard alone; Lighthouse Accessibility check passes target threshold cleanly.
- **Testing Requirements:** Keyboard walkthrough + browser accessibility audit (e.g., Lighthouse / DevTools).

---

## M7 — QA, Production Build & Deployment

### `T-027` — Final Content & Asset Swap (When Client Supplies Pending Items)
- **Description:** Insert real email, phone, GitHub/LinkedIn URLs, portrait photo, lab screenshots, and optional CV PDF into `src/data/` and `public/`. Confirm zero broken links or unintended placeholders.
- **Related Requirement IDs:** `FR-016`, `FR-017`, `DEP-005`, `DEP-007`
- **Dependencies:** `T-002`, `T-003`, `T-026`
- **Priority:** Medium (P2) — conditional on asset delivery
- **Expected Deliverable:** Production-ready content and optimized media assets.
- **Acceptance Criteria:** Every real asset renders properly; any still-missing optional asset stays cleanly hidden/labeled.
- **Testing Requirements:** Full link & image load check on production build.

### `T-028` — Full Acceptance QA & Production Build Verification
- **Description:** Run `npm run lint`, `npx tsc --noEmit`, `npm run build` (and static export if configured). Verify every acceptance criterion `AC-001`–`AC-009` and inspect browser console for zero errors/warnings.
- **Related Requirement IDs:** `AC-001`–`AC-009`, `NFR-007`, `NFR-009`
- **Dependencies:** `T-024`–`T-027`
- **Priority:** Critical (P0)
- **Expected Deliverable:** Clean production build + QA pass summary.
- **Acceptance Criteria:** All `AC-001`–`AC-009` pass; zero runtime console errors; zero backend/API routes present.
- **Testing Requirements:** Build/lint/typecheck + manual end-to-end smoke test across routes.

### `T-029` — Deploy to Approved Static Host & Post-Deploy Smoke Test
- **Description:** Configure static hosting target (`DEP-009`), deploy production build, verify HTTPS, custom domain (if provided), routing on hard refresh (`/projects/<slug>`), 404 handling, and mobile rendering on live URL.
- **Related Requirement IDs:** `NFR-001`, `DEP-009`, `ADR-011`
- **Dependencies:** `T-028`, `T-002`
- **Priority:** Critical (P0)
- **Expected Deliverable:** Live deployed URL + post-deploy verification checklist.
- **Acceptance Criteria:** All 8 routes, 4 case studies, filters, gallery, contact flow, and 404 work on the live production URL.
- **Testing Requirements:** Live smoke test across desktop & mobile browsers.
