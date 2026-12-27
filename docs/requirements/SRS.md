# Software Requirements Specification (SRS)

**Project:** Mahi's Portfolio  
**Document ID:** `SRS-MAHI-PORTFOLIO-001`  
**Document Path:** `docs/requirements/SRS.md`  
**Version:** `1.0.0-draft`  
**Date:** 2026-12-27  
**Status:** Draft — Pending Client Sign-Off on Open Items (`Section 10`)  
**Source Documents:**
- Stakeholder instructions (`Project: Mahi's Portfolio`; frontend-only Next.js; no backend, database, authentication, or custom API)
- `docs/project-management/PROJECT_AUDIT.md`
- `docs/requirements/PROJECT_BRIEF.md`
- `docs/quality/DESIGN_AUDIT.md`
- `docs/design/design-system.md` & `docs/design/html/*.html`

---

## 1. Introduction & Project Scope

### 1.1 Purpose
This Software Requirements Specification (SRS) defines the complete, verifiable, and traceable functional, non-functional, page-level, responsive, SEO, accessibility, and constraint requirements for **Mahi's Portfolio**. It serves as the single engineering baseline for architecture, implementation, QA, and client acceptance.

### 1.2 Product Overview & Scope
The product is a **frontend-only, statically rendered Next.js portfolio website** presenting an IT Support & Junior System Engineer profile, hands-on infrastructure/lab projects, technical skills, internship experience, services, and contact options.

- **In Scope:** 8 portfolio views (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/projects/[slug]`, `/services`, `/contact`), shared responsive header/footer and mobile navigation drawer, client-side project category filtering, interactive project gallery viewer, client-side contact form validation (with frontend-only handling pending client decision), error/empty/404/placeholder UI states, dark-tech design system implementation, SEO metadata, and WCAG AA accessibility.
- **Out of Scope:** Backend server, custom API routes, database, headless CMS, user accounts/authentication, admin panel, blog, light-mode toggle, e-commerce, analytics scripts (unless later approved), and any unapproved features not present in the brief or design assets.

### 1.3 Definitions & Traceability Conventions
- **FR-xxx:** Functional Requirement
- **NFR-xxx:** Non-Functional Requirement
- **PG-xxx:** Page-Wise Requirement
- **RSP-xxx:** Responsive Requirement
- **SEO-xxx:** Search Engine Optimization Requirement
- **A11Y-xxx:** Accessibility Requirement
- **CON-xxx / EXC-xxx:** Constraint / Explicit Exclusion
- **ASM-xxx / DEP-xxx:** Assumption / Dependency
- **AC-xxx:** Acceptance Criterion
- **Priority Levels:** `Must` (required for v1 launch), `Should` (strongly recommended), `Conditional` (required only when corresponding client asset is provided).

---

## 2. Project Objectives

| ID | Objective | Success Measure |
| --- | --- | --- |
| **OBJ-001** | Establish a credible, dark-tech infrastructure identity tailored to IT Support & Junior System Engineer hiring. | Consistent visual implementation of `docs/design/design-system.md` across all 8 views without clutter or neon excess. |
| **OBJ-002** | Communicate verified technical capabilities, practical lab work, and internship experience clearly. | All 4 lab case studies, 8 skill categories, Shohoz.com internship, and 10 services accurately rendered from typed static data. |
| **OBJ-003** | Maintain strict honesty regarding qualifications and pending assets. | CSL Academy courses labeled as completed online training (not vendor certifications); ongoing study separated; missing media/links never faked. |
| **OBJ-004** | Enable smooth discovery and recruiter contact flows on desktop, tablet, and mobile. | Clear primary CTAs, working navigation/drawer, working project filters, and validated contact workflow across `360px–1440px`. |
| **OBJ-005** | Deliver a fast, maintainable, zero-backend Next.js frontend. | Clean static build with zero runtime backend/database/API dependencies. |

---

## 3. Target Users

| ID | User Group | Primary Needs | Key Entry Pages |
| --- | --- | --- | --- |
| **USR-001** | **IT Hiring Managers & Technical Recruiters** | Rapidly verify role fit, education, internship timeline, core stack, and contact details. | `/`, `/about`, `/experience`, `/contact` |
| **USR-002** | **Infrastructure Leads & Engineering Teams** | Evaluate hands-on depth across Linux, networking, virtualization, and CCTV/NVR labs via workflows and architecture. | `/projects`, `/projects/[slug]`, `/skills` |
| **USR-003** | **MSPs & Support/Project Contacts** | Review practical IT support and infrastructure services plus structured working process before reaching out. | `/services`, `/contact` |
| **USR-004** | **Mobile / Keyboard / Assistive-Tech Visitors** | Navigate comfortably on small screens or via keyboard/screen reader with clear focus indicators and contrast. | All pages |

---

## 4. Functional Requirements

| ID | Priority | Requirement | Source |
| --- | --- | --- | --- |
| **FR-001** | Must | The application shall render 8 routes (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/projects/[slug]`, `/services`, `/contact`) as a frontend-only Next.js site driven by typed local static data modules. | Stakeholder, `PROJECT_BRIEF` FR-01 |
| **FR-002** | Must | The application shall render a persistent, sticky global header (`h-16`) containing the brand mark/name/subtitle, 6 navigation links (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Services`), a primary `Contact Me` CTA linking to `/contact`, and a mobile menu toggle. | `global-header.html`, `PROJECT_BRIEF` FR-02 |
| **FR-003** | Must | The active route shall be visually highlighted in the header navigation and mobile drawer and expose `aria-current="page"`. | `global-header.html`, `DESIGN_AUDIT` |
| **FR-004** | Must | On viewports `< 1024px`, activating the mobile menu button shall open a slide-out navigation drawer (`drawer-left`) containing all 6 links and `Contact Me`, closable via close button, backdrop click, route change, or `Escape` key. | `global-header.html`, `DESIGN_AUDIT` |
| **FR-005** | Must | The application shall render a single canonical global footer across all pages displaying brand summary, site navigation links, contact details/social links (when supplied), copyright (`© 2026 ...`), and location (`Dhaka, Bangladesh`). Variant selection is pending `DA-01`. | `global-footer.html`, `DESIGN_AUDIT` #1 |
| **FR-006** | Must | Sub-pages shall display a breadcrumb trail (`Home / <Page>`, and `Home / Projects / <Project Title>` on case studies) with working links back to parent routes. | `about.html`–`contact.html` |
| **FR-007** | Must | The `/projects` page shall provide client-side category filtering across `All Projects`, `Linux & Servers`, `Networking`, `Virtualization`, and `IT Infrastructure`, updating the visible project list and count readout (`SHOWING X OF Y LABS`) without page reload. | `projects.html`, `PROJECT_BRIEF` FR-04 |
| **FR-008** | Must | When a filter yields zero matches, `/projects` shall render the empty state (`0 MATCHES_FOUND`) with a working `Reset filters` button restoring `All Projects`. | `projects.html`, `ui-state-library.html` |
| **FR-009** | Must | Each of the 4 technical labs (`Linux Web Server & WordPress Hosting`, `Samba & NFS File Sharing`, `Virtualization & Networking Lab`, `CCTV & NVR Lab`) shall resolve to its own statically generated `/projects/[slug]` route with previous/next project navigation and a `Back to Projects` link. | `project-case-study.html`, `PROJECT_BRIEF` FR-05 |
| **FR-010** | Must | Visiting an unknown or invalid `/projects/[slug]` URL shall display a dedicated `Case Study Not Found` (404) state matching `ui-state-library.html` with a `Back to Projects` CTA. | `ui-state-library.html`, `PROJECT_BRIEF` FR-05 |
| **FR-011** | Must | Each `/projects/[slug]` page shall include an interactive Project Gallery viewer allowing selection among 3 labeled thumbnails/slides per project, displaying active title, caption, and real screenshot image when supplied or an honest labeled placeholder frame when pending. | `project-case-study.html`, `PROJECT_BRIEF` FR-06 |
| **FR-012** | Must | The `/contact` inquiry form shall perform client-side validation for `Full Name` (required), `Email Address` (required, valid format), `Subject` (required), `Inquiry Type` (required: `Job Opportunity`, `IT Support`, `Infrastructure Project`, `Professional Collaboration`, `Other`), and `Message` (required). | `contact.html`, `PROJECT_BRIEF` FR-07 |
| **FR-013** | Must | On invalid submission, the `/contact` form shall block submission, display the summary error banner plus field-level error messages linked via `aria-describedby`, and mark invalid inputs with `aria-invalid="true"`. | `contact.html`, `ui-state-library.html` |
| **FR-014** | Must | On valid submission, the `/contact` form shall execute only the client-approved frontend-only behavior (per `Q-03` / `DA-06`) and **shall never falsely claim** an email was delivered by a backend. | Stakeholder, `PROJECT_BRIEF` FR-08 |
| **FR-015** | Must | Completed online courses from **CSL Academy** (`RHCSA`, `IT Essentials`) shall be explicitly labeled as *completed online training courses*, visually separated from **Currently Learning** tracks (`CCNA`, `MikroTik RouterOS`, `Proxmox`, `Red Hat Service Automation with Ansible`), and never presented as official vendor certifications. | `about.html`, `skills.html`, `PROJECT_BRIEF` FR-10 |
| **FR-016** | Must | Missing external URLs (GitHub, LinkedIn), email, and phone shall not render broken `#` anchor links; they shall either display verified values once provided or non-navigating pending/omitted states. | `contact.html`, `PROJECT_BRIEF` FR-11 |
| **FR-017** | Conditional | A `Download CV` control shall remain **hidden or disabled** until a real CV PDF file is provided in the repository/public assets. When provided, it shall trigger download/view of that PDF. | `ui-state-library.html`, `PROJECT_BRIEF` FR-09 |
| **FR-018** | Should | All portfolio content (profile metadata, contact details, links, education, training, skills, experience, 4 case studies, 10 services, process steps) shall be centralized in typed local data modules so updates require editing data files rather than layout components. | `PROJECT_BRIEF` A-03 |

---

## 5. Non-Functional Requirements

| ID | Category | Priority | Requirement | Source |
| --- | --- | --- | --- | --- |
| **NFR-001** | **Architecture** | Must | Frontend-only Next.js application (App Router + TypeScript recommended). Zero custom backend server, zero API routes, zero database, zero auth. Compatible with static pre-rendering / static export (`output: 'export'` when hosting requires). | Stakeholder, `PROJECT_BRIEF` |
| **NFR-002** | **Styling & Tokens** | Must | Compiled Tailwind CSS build (no Tailwind Play CDN) implementing all 29 verified color tokens, radii, spacing scale (`4px`/`8px` system), typography sizes, and motion tokens from `docs/design/design-system.md`. | `design-system.md`, `DESIGN_AUDIT` |
| **NFR-003** | **Typography** | Must | Load `Space Grotesk` (600, 700), `Inter` (400, 500), and `JetBrains Mono` (500) via `next/font/google` (or optimized local fonts). Set `JetBrains Mono` CSS fallback strictly to `monospace` (fixing the prototype `sans-serif` bug). | `design-system.md`, `DESIGN_AUDIT` #7 |
| **NFR-004** | **Performance** | Should | Keep client-side JavaScript minimal (default to React Server Components / static HTML; use `'use client'` only for interactive islands: mobile drawer, project filter, gallery viewer, contact form). Avoid unnecessary runtime libraries. | Best practice |
| **NFR-005** | **Motion** | Must | Interactive state transitions shall complete in `120ms ease-out`; drawer enter `220ms cubic-bezier(0.2, 0, 0, 1)`; exit `150ms cubic-bezier(0.3, 0, 1, 1)`. Animate only `transform`, `opacity`, `border-color`, and `background-color`. Respect `prefers-reduced-motion`. | `design-system.md`, `DESIGN_AUDIT` |
| **NFR-006** | **Maintainability** | Must | Reusable shared components (Header, MobileDrawer, Footer, Breadcrumb, Button, Card, Badge, SectionHeader, StateViews) with zero duplicated markup across pages and strict TypeScript typing (`strict: true`). | `DESIGN_AUDIT` |
| **NFR-007** | **Browser Compatibility** | Must | Function cleanly without layout breakage in current evergreen Chrome, Edge, Firefox, and Safari. | `PROJECT_BRIEF` |
| **NFR-008** | **Security & Privacy** | Must | No secrets, API keys (except public client-side form IDs if a third-party service is later approved), or sensitive personal data hardcoded in source control. External links opened in a new tab shall include `rel="noopener noreferrer"`. | Best practice |
| **NFR-009** | **Code Quality** | Should | Pass TypeScript type-check (`tsc --noEmit`), ESLint, and production build (`next build`) with zero errors prior to handoff. | Best practice |

---

## 6. Page-Wise Requirements

| ID | Route | Page | Required Sections & Specific Behavior | Source |
| --- | --- | --- | --- | --- |
| **PG-001** | `/` | **Home** | Hero (`IT SUPPORT / SYSTEM ENGINEERING`, name, title, summary, `Explore My Projects` → `/projects`, `Contact Me` → `/contact`, `infra-lab // topology-monitor` visual card pending `DA-04`); Quick Profile Metrics (6 items); About Teaser (portrait frame + summary + `Read More About Me` → `/about`); Core Capabilities (6 cards); Featured Projects (4 cards → `/projects/[slug]`); Industry Experience teaser (`Shohoz.com` + `View Experience` → `/experience`); Services teaser (7 compact cards); Contact CTA. | `home.html`, `home.png` |
| **PG-002** | `/about` | **About** | Breadcrumb + Header; Professional Background + Profile Summary Card (portrait slot, name, title, location, degree, institution, academic status); Professional Interests (6 cards); Education Timeline (Diploma in Engineering CST final semester, SSC 2022 GPA `4.86 / 5.00`); Completed Training Courses (CSL Academy disclaimer + RHCSA & IT Essentials); Current Learning (4 active tracks); Career Direction + CTAs (`/projects`, `/contact`). | `about.html`, `about.png` |
| **PG-003** | `/skills` | **Technical Skills** | Breadcrumb + Header; Core Infrastructure & Support Categories (8 cards: Operating Systems, Linux System Administration, Networking, Server & Web Technologies, Virtualization, IT Support & Hardware, Database, Productivity & Mail Tools); Ongoing Technical Study (4 cards clearly labeled `Currently Learning`); Professional Skills (6 workflow/interpersonal cards); Contact CTA. | `skills.html`, `skills.png` |
| **PG-004** | `/experience` | **Experience** | Breadcrumb + Header; Career Timeline (`IT Support Intern`, `Shohoz.com`, `October 2026 – December 2026`, `Dhaka, Bangladesh`, `On-site IT Operations`, 6 key responsibilities); Areas of Practical Work (4 cards); From Academic Foundation to Live IT Support narrative; Next Focus Areas (4 tags); Next Step CTAs (`/projects`, `/contact`). | `experience.html`, `experience.png` |
| **PG-005** | `/projects` | **Projects & Technical Labs** | Breadcrumb + Header; Category filter buttons (`FR-007`) + result count; 2-column desktop grid of 4 lab cards (visual/diagram area, metadata row, category label, title, summary, tech tags, `View Details →` link to `/projects/[slug]`); Empty filter state (`FR-008`); Contact CTA. | `projects.html`, `projects.png` |
| **PG-006** | `/projects/[slug]` | **Project Case Study** | Breadcrumb (`Home / Projects / <Title>`); Optional project switcher strip (horizontally scrollable on mobile, offset cleanly below sticky header); Case study hero + visual frame; Purpose & Background + Objectives; Technologies Used; Hands-On Responsibilities + step-by-step Technical Workflow; Key Features; Interactive Project Gallery (`FR-011`, 3 slides per project); Project Learnings; Previous/Next Project & `Back to Projects` navigation; Contact CTA. Unknown slugs render `FR-010`. | `project-case-study.html`, `ui-state-library.html` |
| **PG-007** | `/services` | **Services** | Breadcrumb + Header; Technical Services (10 cards covering IT Support, Windows install, Linux install, Linux Server Admin, Apache/WordPress, Samba/NFS, Network Setup, VM Setup, CCTV/NVR, Hardware Troubleshooting); Preferred Technical Areas (4 cards); How I Work (4-step process); Contact CTA. | `services.html`, `services.png` |
| **PG-008** | `/contact` | **Contact** | Breadcrumb + Header; Contact Information (Email, Phone, Location `Dhaka, Bangladesh`, LinkedIn, GitHub — pending states handled per `FR-016`); Inquiry Form (`FR-012`–`FR-014`); Areas of Professional Interest (5 tags); Base Location card (`Dhaka, Bangladesh (UTC+6)`). | `contact.html`, `contact.png` |
| **PG-009** | `not-found` | **Not Found (404)** | Branded global 404 page matching the `ui-state-library.html` `Case Study Not Found` visual language with a clear message and primary action back to `/` (and `/projects` for project 404s). | `ui-state-library.html` |

---

## 7. Responsive Requirements

| ID | Breakpoint | Layout & Behavior | Source |
| --- | --- | --- | --- |
| **RSP-001** | **Desktop (`>= 1024px`)** | Centered `max-w-7xl` (`1280px`) container, `32px` horizontal padding, 12-column grid (`24px` gutters), full inline header nav (6 links + `Contact Me`), multi-column card grids (2/3/4 columns per prototype). | `design-system.md` |
| **RSP-002** | **Tablet (`640px – 1023px`)** | 8-column grid, `24px` horizontal padding and gutters; header collapses to compact bar + mobile drawer trigger below `1024px`; cards reflow cleanly to 2 columns without cramped text or clipped tags. | `design-system.md`, `global-header.html` |
| **RSP-003** | **Mobile (`< 640px`, verified down to `360px`)** | 4-column / single-column stack, `16px` horizontal padding and gutters; typography scales to `display-lg-mobile` (`32px`) and `headline-lg-mobile` (`28px`); touch targets `>= 40px`–`44px`; zero horizontal overflow across all pages. | `design-system.md`, `ui-state-library.html` |
| **RSP-004** | **Case Study Switcher Bar** | Secondary project switcher strip on `/projects/[slug]` shall wrap cleanly or scroll horizontally inside its container without pushing document width past `100vw` or overlapping the sticky `h-16` primary header. | `DESIGN_AUDIT` |
| **RSP-005** | **Viewport Height Hygiene** | All pages shall use `min-h-screen` (replacing the prototype `min-h-[1024px]` utility). | `DESIGN_AUDIT` #8 |

---

## 8. SEO & Accessibility Requirements

### 8.1 SEO Requirements
| ID | Priority | Requirement | Source |
| --- | --- | --- | --- |
| **SEO-001** | Must | Every route shall define unique, descriptive `<title>` and `<meta name="description">` via Next.js Metadata API. | `PROJECT_BRIEF` |
| **SEO-002** | Must | Each page shall maintain valid semantic heading hierarchy with **exactly one `<h1>`** and logical `<h2>`–`<h3>` nesting. | `DESIGN_AUDIT` |
| **SEO-003** | Must | All pages shall use clean, human-readable, lowercase URL paths (no hash-fragment routing). | `PROJECT_BRIEF` A-02 |
| **SEO-004** | Conditional | Open Graph metadata (`og:title`, `og:description`, `og:image`), canonical URLs, `robots.txt`, and `sitemap.xml` shall be configured once the production domain and OG image are supplied (`Q-09`). | `PROJECT_BRIEF` |
| **SEO-005** | Must | All future `<img>` elements shall include descriptive `alt` text (empty `alt=""` only for purely decorative visuals). | Best practice |

### 8.2 Accessibility Requirements (WCAG 2.1 Level AA Target)
| ID | Priority | Requirement | Source |
| --- | --- | --- | --- |
| **A11Y-001** | Must | Maintain WCAG AA contrast (`>= 4.5:1` normal text, `>= 3:1` large text) across all text/surface pairs. Review inline form error tint on `#111C2C` cards (`#EF4444` is `4.55:1`; lighter tint optional per `DA-08`). | `DESIGN_AUDIT` |
| **A11Y-002** | Must | Strengthen default form control borders (`input`, `select`, `textarea`) on `/contact` so empty fields remain clearly discernible against `#090E17`/`#111C2C` (addressing the `1.32:1` `#1D293B` border finding, pending `DA-08`). | `DESIGN_AUDIT` #5 |
| **A11Y-003** | Must | Include a keyboard-accessible `Skip to main content` link targeting `<main id="main-content">` in the root layout. | `DESIGN_AUDIT` |
| **A11Y-004** | Must | All interactive elements (links, buttons, filters, gallery thumbnails, inputs, drawer controls) shall display a visible `2px` `#16B8C9` keyboard focus ring (`focus-visible:ring-2`). | `design-system.md` |
| **A11Y-005** | Must | Support full keyboard navigation including `Tab`/`Shift+Tab`, `Enter`/`Space`, and `Escape` to close the mobile drawer (with focus management and `aria-expanded` on the trigger). | `DESIGN_AUDIT` |
| **A11Y-006** | Must | Respect `prefers-reduced-motion` via Tailwind `motion-reduce:` utilities and/or global CSS media query disabling non-essential animations and transitions. | `design-system.md`, `DESIGN_AUDIT` |
| **A11Y-007** | Must | Wrap page content in semantic landmarks (`<header>`, `<nav aria-label="...">`, `<main>`, `<footer>`, `<section>`). Associate every form control with a visible `<label htmlFor="...">` and link validation messages via `aria-describedby`. | `contact.html`, `DESIGN_AUDIT` |
| **A11Y-008** | Must | Decorative icon glyphs shall carry `aria-hidden="true"`; icon-only buttons/links (hamburger, close, social icons) shall carry explicit `aria-label` attributes. | `global-header.html`, `global-footer.html` |

---

## 9. Constraints & Exclusions

| ID | Type | Statement | Source |
| --- | --- | --- | --- |
| **CON-001** | Constraint | The application MUST be built using **Next.js** as a **frontend-only** project. | Stakeholder |
| **CON-002** | Constraint | All content changes happen through code/static data modules in the repository. | Stakeholder |
| **CON-003** | Constraint | Color palette, typography, spacing, and visual language must adhere to `docs/design/design-system.md` (dark mode only). | `design-system.md` |
| **CON-004** | Constraint | Do not use Tailwind Play CDN in production code. | `PROJECT_AUDIT` |
| **EXC-001** | Exclusion | **No backend server** (no Node/Express/Python/custom server logic). | Stakeholder |
| **EXC-002** | Exclusion | **No database** (no SQL/NoSQL/ORM/persistent storage). | Stakeholder |
| **EXC-003** | Exclusion | **No authentication, user accounts, sessions, or admin panel.** | Stakeholder |
| **EXC-004** | Exclusion | **No custom API routes** (`app/api/*` or `pages/api/*`). | Stakeholder |
| **EXC-005** | Exclusion | **No unapproved features** (no blog, light-mode toggle, CMS, newsletter signup, testimonials, live chat, or fabricated uptime/metrics). | Stakeholder, `design-system.md` |
| **EXC-006** | Exclusion | **No fabricated personal data or misleading certifications** (no invented emails, phones, URLs, or presenting CSL Academy courses as vendor-issued certs). | `PROJECT_BRIEF`, `about.html` |

---

## 10. Assumptions & Dependencies

### 10.1 Assumptions
- **ASM-001:** Next.js App Router with TypeScript and compiled Tailwind CSS is used for implementation.
- **ASM-002:** Deployment targets a static-friendly host (e.g., Vercel, Netlify, Cloudflare Pages, or GitHub Pages) once confirmed (`Q-09`).
- **ASM-003:** Placeholder visual frames (or approved inline SVG infrastructure diagrams per `DA-05`) are acceptable during development until real screenshots and portrait photo are delivered.
- **ASM-004:** Bundled icons (e.g., `lucide-react`) or Google Fonts `Material Symbols Outlined` will be finalized per `Q-10`.

### 10.2 Client Dependencies / Open Approvals Required
- **DEP-001 (`Q-01` / `DA-02`):** Confirm display name and monogram (**Atikur Rahman / `AR`** vs. **Mahi**).
- **DEP-002 (`DA-01`):** Approve canonical footer variant (4-column `global-footer.png` vs. 3-column embedded footer).
- **DEP-003 (`DA-03`):** Approve eyebrow numbering convention (`01 //` on all pages vs. unnumbered).
- **DEP-004 (`DA-04`):** Approve keeping the Home hero `infra-lab // topology-monitor` card (with `> systemctl status` line) or simplifying it.
- **DEP-005 (`Q-02`):** Supply verified email address, optional phone number, GitHub URL, and LinkedIn URL.
- **DEP-006 (`Q-03` / `DA-06`):** Choose frontend-only `/contact` submission behavior (`mailto:` draft + copy email, third-party endpoint, or clearly labeled preview).
- **DEP-007 (`Q-04`–`Q-06` / `DA-05`, `DA-07`):** Provide portrait photo, project screenshots (4 cards + 12 gallery slides), and optional CV PDF (plus desired button placement).
- **DEP-008 (`Q-08`):** Confirm Shohoz.com internship dates (`October 2026 – December 2026`), academic status wording, and copyright year (`2026`).
- **DEP-009 (`Q-09`):** Confirm hosting platform and custom domain for SEO/OG/sitemap configuration.
- **DEP-010 (`DA-08`):** Confirm slightly stronger empty form input borders and optional lighter error text tint on cards.

---

## 11. Acceptance Criteria

| ID | Verifies | Pass Condition (Testable) |
| --- | --- | --- |
| **AC-001** | `FR-001`, `NFR-001`, `EXC-001`–`EXC-004` | `next build` succeeds cleanly with zero `app/api/*` routes, zero database/ORM packages, zero auth logic, and all 8 routes plus 4 case study slugs generated. |
| **AC-002** | `FR-002`–`FR-005` | Header, mobile drawer, and single canonical Footer render consistently across all 8 pages; active link shows `aria-current="page"`; mobile drawer opens/closes via button, backdrop, link click, and `Escape`. |
| **AC-003** | `FR-007`, `FR-008` | Selecting each of the 5 category filters on `/projects` displays only matching labs and accurate count text; empty state renders `0 MATCHES_FOUND` and `Reset filters` restores all 4 labs. |
| **AC-004** | `FR-009`–`FR-011` | All 4 `/projects/[slug]` pages load distinct case study data, switch across 3 gallery slides interactively, and link correctly to prev/next projects. Navigating to `/projects/does-not-exist` renders the `Case Study Not Found` view with a working `Back to Projects` link. |
| **AC-005** | `FR-012`–`FR-014` | Submitting `/contact` with blank/invalid inputs shows summary + field-level errors linked via `aria-describedby` and `aria-invalid="true"`. Valid submission triggers only the approved frontend-only behavior with zero fake backend claims. |
| **AC-006** | `FR-015`–`FR-017` | CSL Academy courses clearly state they are online training courses (not official certifications); ongoing tracks are separate; no dead `#` placeholder links exist; `Download CV` is hidden/disabled unless a real PDF is present. |
| **AC-007** | `RSP-001`–`RSP-005` | Visual verification at `360px`, `390px`, `768px`, `1024px`, and `1280px` shows zero horizontal overflow, clean grid reflow, readable text, and no overlapping sticky headers. |
| **AC-008** | `NFR-002`, `NFR-003`, `NFR-009` | Zero Tailwind Play CDN `<script>` tags exist; `JetBrains Mono` falls back to `monospace`; `tsc --noEmit` and `eslint` pass with zero errors. |
| **AC-009** | `SEO-001`–`SEO-003`, `A11Y-001`–`A11Y-008` | Every page has a unique `<title>`, meta description, and single `<h1>`; `Skip to main content` works via keyboard; focus rings are clearly visible; `prefers-reduced-motion` suppresses animations; icon-only controls have `aria-label`. |
