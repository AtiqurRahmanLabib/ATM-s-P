# Project Audit Report

**Repository Path:** `c:\Projects\Mahi's Portfolio`  
**Audit Date:** 2026-12-27  
**Audit Scope:** Full read-only inspection of all existing files, folders, configuration, and design assets in the repository. No existing files were modified or deleted.

---

## 1. Project Overview

The repository is currently in a **design-assets-only** state. It contains **23 files (4,087,081 bytes / ~3.90 MiB)** organized solely under `docs/design/`:

- **1** design system specification (`design-system.md`)
- **11** desktop PNG mockups/component previews (`1280px` wide)
- **11** standalone HTML/Tailwind CDN prototype files (`docs/design/html/`)

All design documentation and HTML prototypes describe a dark-tech portfolio website for **Atikur Rahman — IT Support & Junior System Engineer**, based in **Dhaka, Bangladesh**, covering these pages and flows:

- **Home** (`home.html` / `home.png`) — Hero, simulated `infra-lab // topology-monitor` card, summary metrics, About teaser, Core Capabilities, 4 Featured Projects, Industry Experience teaser, Services overview, Connect CTA
- **About** (`about.html` / `about.png`) — Background, interests, Education Timeline (Final-semester Diploma in Engineering in CST at Infra Polytechnic Institute, Barisal; SSC 2022 Science, GPA 4.86 / 5.00), Completed Training Courses from CSL Academy (explicitly labeled as online training courses, not official vendor certifications: RHCSA, IT Essentials), Current Learning (CCNA, MikroTik RouterOS, Proxmox, Red Hat Service Automation with Ansible)
- **Technical Skills** (`skills.html` / `skills.png`) — Categorized infrastructure/support capabilities, ongoing study, professional skills
- **Experience** (`experience.html` / `experience.png`) — IT Support Intern at Shohoz.com (October 2026 – December 2026, Dhaka, Bangladesh) and practical work areas
- **Projects** (`projects.html` / `projects.png`) — 4 lab/infrastructure projects:
  1. Linux Web Server & WordPress Hosting
  2. Samba & NFS File Sharing
  3. Virtualization & Networking Lab
  4. CCTV & NVR Lab
- **Project Case Study** (`project-case-study.html` / `project-case-study.png`) — Interactive client-side template containing structured data for all 4 projects, workflow steps, features, learnings, and labeled screenshot gallery placeholders
- **Services** (`services.html` / `services.png`) — IT support and infrastructure services, preferred areas, working approach
- **Contact** (`contact.html` / `contact.png`) — Contact info placeholders and inquiry form (UI preview with client-side validation only; no backend)
- **Reusable Design Assets** — Global header (`global-header`), global footer (`global-footer`), and responsive UI state library (`ui-state-library`)

**Repository State:** Pre-development / assets staged. No application source code, package manifest, build pipeline, version control repository, or client requirements document exists yet.

---

## 2. Existing Repository Structure

Verified complete tree (no hidden root files or `.git` directory exist):

```text
c:\Projects\Mahi's Portfolio\
└── docs/
    ├── design/
    │   ├── design-system.md           (10,513 bytes)
    │   ├── home.png                   (648,269 bytes)
    │   ├── about.png                  (442,512 bytes)
    │   ├── skills.png                 (340,468 bytes)
    │   ├── experience.png             (279,221 bytes)
    │   ├── projects.png               (279,452 bytes)
    │   ├── project-case-study.png     (487,734 bytes)
    │   ├── services.png               (409,716 bytes)
    │   ├── contact.png                (214,155 bytes)
    │   ├── global-header.png          (66,537 bytes)
    │   ├── global-footer.png          (67,773 bytes)
    │   ├── ui-state-library.png       (344,359 bytes)
    │   └── html/
    │       ├── home.html              (72,208 bytes | 919 lines)
    │       ├── about.html             (48,166 bytes | 671 lines)
    │       ├── skills.html            (49,412 bytes | 642 lines)
    │       ├── experience.html        (38,197 bytes | 553 lines)
    │       ├── projects.html          (50,886 bytes | 654 lines)
    │       ├── project-case-study.html(81,977 bytes | 1,075 lines)
    │       ├── services.html          (51,363 bytes | 649 lines)
    │       ├── contact.html           (42,437 bytes | 614 lines)
    │       ├── global-header.html     (17,271 bytes | 263 lines)
    │       ├── global-footer.html     (11,978 bytes | 202 lines)
    │       └── ui-state-library.html  (32,477 bytes | 489 lines)
    └── project-management/
        └── PROJECT_AUDIT.md           (created by this audit)
```

- **Duplicate files:** **None.** Every PNG and HTML file has a unique SHA-256 hash.
- **Root configuration / documentation files:** **None** (no `.git`, `README.md`, `package.json`, `tsconfig.json`, bundler config, linter config, `.gitignore`, CI/CD config, or client requirement/PRD files).

---

## 3. Available Design Assets

### 3.1 Design System Specification

File: `docs/design/design-system.md` (237 lines, YAML token definitions + prose guidelines)

- **Aesthetic:** Dark Infrastructure Technology (mode-invariant dark theme)
- **Color Palette:** 29 color tokens defined in YAML (`deep-navy: #090E17`, `elevated-card: #111C2C`, `surface-container-high: #17253A`, `border-slate: #1D293B`, `outline-variant: #263142`, `electric-cyan` / `primary: #16B8C9`, `accent-blue` / `secondary: #3B82F6`, `text-primary: #F8FAFC`, `text-secondary: #94A3B8`, semantic `success: #10B981`, `warning: #F59E0B`, `error: #EF4444`, and `on-*` / `*-container` variants). **Verified:** All 29 tokens match the `tailwind.config` embedded in all 11 HTML files with zero discrepancies.
- **Typography:** `Space Grotesk` (600, 700), `Inter` (400, 500), `JetBrains Mono` (500)
- **Layout & Spacing:** `max-w-7xl` (`1280px`) container, 8px base scale (`gutter-xs: 4px` to `section-lg: 96px`), 12-col desktop / 8-col tablet / 4-col mobile grids
- **Shapes & Motion:** Corner radii (`4px` to `9999px`), transition tokens (`state-change: 120ms`, `surface-enter: 220ms`, `surface-exit: 150ms`)
- **Voice & Accessibility Rules:** Engineering-led tone, uppercase mono section eyebrows, keyboard focus ring (`2px` `#16B8C9`), `prefers-reduced-motion` guidance

### 3.2 Visual Mockups (`docs/design/*.png`)

All 11 PNG files are **unique** desktop-width (`1280px`) full-page captures. No tablet or mobile mockups are present.

| File                     | Dimensions (px) | Size (bytes) | SHA-256 Prefix |
| ------------------------ | --------------- | ------------ | -------------- |
| `home.png`               | `1280 × 5424`   | 648,269      | `FA7B647975B0` |
| `project-case-study.png` | `1280 × 4495`   | 487,734      | `0C881E6A231C` |
| `services.png`           | `1280 × 3399`   | 409,716      | `8BF7D217D608` |
| `about.png`              | `1280 × 3365`   | 442,512      | `E4C25D712DE3` |
| `ui-state-library.png`   | `1280 × 3199`   | 344,359      | `3CF737BCDF76` |
| `skills.png`             | `1280 × 3049`   | 340,468      | `63368BA7BD9E` |
| `experience.png`         | `1280 × 2592`   | 279,221      | `26E01CC7B15F` |
| `projects.png`           | `1280 × 2500`   | 279,452      | `6237D2D7807F` |
| `contact.png`            | `1280 × 1780`   | 214,155      | `B800C6288938` |
| `global-footer.png`      | `1280 × 1024`   | 67,773       | `F4EBCF946F12` |
| `global-header.png`      | `1280 × 1024`   | 66,537       | `1E4BF88562F5` |

### 3.3 HTML Reference Prototypes (`docs/design/html/*.html`)

All 11 HTML files are **unique**, contain **0 `<img>` tags** and **0 `<svg>` tags**, and share an **identical** inline `tailwind.config` block (SHA-256 prefix `50aa0396c2`).

| File                      | Lines | Bytes  | `<form>` | `<script>` | `<style>` | SHA-256 Prefix |
| ------------------------- | ----- | ------ | -------- | ---------- | --------- | -------------- |
| `project-case-study.html` | 1,075 | 81,977 | 0        | 3          | 1         | `BE13A5458271` |
| `home.html`               | 919   | 72,208 | 0        | 3          | 1         | `1622208286CD` |
| `about.html`              | 671   | 48,166 | 0        | 3          | 1         | `4D0189ECAAB2` |
| `projects.html`           | 654   | 50,886 | 0        | 3          | 1         | `11EF7D2A21A9` |
| `services.html`           | 649   | 51,363 | 0        | 3          | 1         | `9F76BBB540FD` |
| `skills.html`             | 642   | 49,412 | 0        | 3          | 1         | `9C5C637FCD13` |
| `contact.html`            | 614   | 42,437 | 1        | 3          | 1         | `95B08B789C2C` |
| `experience.html`         | 553   | 38,197 | 0        | 3          | 1         | `73CFDD947E81` |
| `ui-state-library.html`   | 489   | 32,477 | 0        | 2          | 1         | `D82DFFA8D904` |
| `global-header.html`      | 263   | 17,271 | 0        | 3          | 1         | `E6A6DBFB7C9B` |
| `global-footer.html`      | 202   | 11,978 | 0        | 2          | 1         | `62D588A33DF8` |

---

## 4. Existing Technical Setup

### Verified Technologies (Design Prototypes Only)

No production framework, runtime, or build system is configured. The HTML prototypes rely exclusively on client-side CDN resources:

| Resource                                                                                                   | Purpose                                                   | Loaded In         |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------- |
| `https://cdn.tailwindcss.com?plugins=forms,container-queries`                                              | Tailwind CSS Play CDN + Forms & Container Queries plugins | All 11 HTML files |
| `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&display=swap`                         | Display/Heading font                                      | All 11 HTML files |
| `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`                                 | Body/UI font                                              | All 11 HTML files |
| `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&display=swap`                            | Technical label font                                      | All 11 HTML files |
| `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block` | Icon font                                                 | All 11 HTML files |

### Verified Functional State in Prototypes

- **Navigation:** All page links use hash anchors (`#home`, `#about`, `#skills`, `#experience`, `#projects`, `#services`, `#contact`, `#contact-form`, `#project-*`, `#case-study-*`), not real page routes.
- **Contact Form (`contact.html`):** `#portfolio-contact-form` uses `novalidate` with client-side JS (`form.addEventListener` + `setTimeout`). It contains **no `action` attribute, no `fetch`/`XMLHttpRequest` call, and no `mailto:` target**. The UI itself states: _"UI preview · Backend pending — Connect a backend endpoint or email service to deliver messages in production."_
- **Case Studies (`project-case-study.html`):** Switches project data client-side via inline JavaScript covering all 4 projects (`Linux Web Server & WordPress Hosting`, `Samba & NFS File Sharing`, `Virtualization & Networking Lab`, `CCTV & NVR Lab`).
- **Version Control & Tooling:** Not initialized (`.git` absent; no `package.json`, lockfile, linter, formatter, test runner, or deployment config).

---

## 5. Missing Information, Files & Assets

### 5.1 Missing Documents & Requirements

- **Client requirement documents / PRD / brief:** None present in the repository.
- **Target tech stack & hosting decision:** Not specified (e.g., Next.js, Astro, React/Vite, static HTML/CSS, Tailwind build setup, deployment platform).
- **Domain name / SEO metadata:** No custom domain, canonical URL, Open Graph image, `robots.txt`, `sitemap.xml`, or favicon exists.
- **CV / Resume PDF:** No PDF file exists. `ui-state-library.html` explicitly notes: _"Download CV action is hidden or disabled until a real PDF is attached."_ No `Download CV` button currently appears in `global-header.html` or `home.html`.
- **Contact form delivery strategy:** No backend API, serverless function, or third-party form provider (e.g., Formspree, Resend, EmailJS) is specified.

### 5.2 Missing Referenced Component Files

`docs/design/design-system.md` (lines 222–237) references a `components/` directory with 10 individual HTML sticker-sheet files that **do not exist** in the repository:

- `@components/badge.html` (`badge-numeric`, `badge-dot`)
- `@components/breadcrumb.html` (`breadcrumb-standard`, `breadcrumb-with-icon`)
- `@components/button.html` (`button-primary`, `button-icon`, `button-with-icon`)
- `@components/card.html` (`card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`)
- `@components/drawer.html` (`drawer-left`)
- `@components/footer.html` (`footer-default`)
- `@components/infrastructure.html` (`infrastructure-default`)
- `@components/loading.html` (`loading-linear`, `loading-linear-2`, `loading-circular`, `loading-circular-2`, `loading-meter`)
- `@components/navigation.html` (`navigation-default`)
- `@components/typography.html` (`typography-display`, `typography-body`, `typography-label`)

### 5.3 Missing Real Personal & Project Media/Data (Verified Placeholders)

- **Portrait photo:** Placeholder in `home.html` and `about.html` (`Portrait placeholder · Photo pending`).
- **Project screenshots & diagrams:** All 4 project cards (`home.html`, `projects.html`) and all 12 gallery slides (`project-case-study.html` — 3 per project) contain labeled text placeholders (`Screenshot placeholder · Pending`).
- **Email address:** `[email placeholder]` (in 9 HTML files' footers) and `[Email address pending]` (in `contact.html`). `you@company.com` appears only as an input placeholder example (`contact.html`, `ui-state-library.html`).
- **Phone number:** `[Phone number pending]` (`contact.html`).
- **GitHub URL:** `#github-placeholder` (9 HTML files) and `[GitHub profile URL pending]` (`contact.html`).
- **LinkedIn URL:** `#linkedin-placeholder` (9 HTML files) and `[LinkedIn profile URL pending]` (`contact.html`).
- **Responsive design mockups:** No tablet or mobile PNG reference screens exist (only `1280px` desktop widths).

---

## 6. Conflicts, Drift & Inconsistencies (Verified)

| Issue                                 | Observed Evidence                                                                                                                                                                                                                                                         | Impact                                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Workspace vs. Content Name**        | Workspace folder is named `Mahi's Portfolio`, while `design-system.md`, all PNGs, all HTML titles, headings, copyright (`© 2026 Atikur Rahman`), and monogram (`AR`) use **Atikur Rahman**. `Mahi` appears `0` times in all files.                                        | Needs confirmation whether Mahi is a nickname/folder name or if content branding differs. |
| **Broken `@components/*` References** | `design-system.md` lists 10 `@components/*.html` files that do not exist in the repo.                                                                                                                                                                                     | Developers cannot follow those design-system links directly.                              |
| **Component ID Mismatch**             | `design-system.md` names IDs like `badge-numeric`, `infrastructure-default`, `card-interactive`; HTML files use `data-component-id` values including `infrastructure-topology`, `card-certification`, `card-education`, `card-timeline`, `button-outline`, `state-empty`. | Minor drift between spec and prototypes when mapping components.                          |
| **Footer Styling Drift**              | `global-footer.html` uses `bg-surface-container` with `transition-colors duration-state-change` on social icon buttons; embedded footers in page files (e.g., `home.html`) use `bg-surface` without those transition classes.                                             | Visual inconsistency if copied from pages instead of a shared footer component.           |
| **Header CTA Target Variance**        | `contact.html` points the header primary button to `#contact-form`, whereas all other pages with a header point to `#contact`.                                                                                                                                            | Needs clean routing (`<a href="/contact">` / `#contact-form`) during implementation.      |
| **Monospace Fallback Bug**            | Every HTML `tailwind.config` defines `'label': ['"JetBrains Mono"', 'sans-serif']` instead of `'monospace'`.                                                                                                                                                              | If `JetBrains Mono` fails to load, labels fall back to sans-serif rather than monospace.  |
| **Design Guideline Tension**          | `design-system.md` states _"Explicitly avoids ... fake terminal screenshots"_. `home.html` / `home.png` hero features a simulated `infra-lab // topology-monitor` widget with a `> systemctl status nginx smbd nfs-server` readout.                                       | Confirm whether the hero topology/status widget is approved as intended.                  |
| **`Download CV` Spec vs. Prototype**  | `design-system.md` cites `Download CV` under Action Labels, and `ui-state-library.html` notes it is disabled/hidden until a PDF is attached; no button exists in header or hero HTML.                                                                                     | Needs decision on whether/where to render CV download once PDF is supplied.               |

---

## 7. Risks & Recommendations

### Risks

1. **No Requirements Baseline (High):** Building without an approved scope/requirements document risks rework on stack choice, routing, CMS/data needs, and contact-form backend.
2. **Incomplete Production Content (High):** Launching with `[email placeholder]`, `#github-placeholder`, `[Phone number pending]`, missing portrait, and 12+ missing project screenshots would produce broken links and placeholder copy in production.
3. **Simulated Contact Form (High):** Porting `contact.html`'s JS as-is would show users a validation/success UI without actually delivering inquiries.
4. **CDN & Font Dependency (Medium):** Prototypes rely on the Tailwind Play CDN (not recommended for production) and external Google Fonts/Material Symbols (render-blocking/fallback risk; note the `sans-serif` fallback on `JetBrains Mono`).
5. **No Version Control (Medium):** Without Git initialized, changes lack rollback history and branch isolation.
6. **Desktop-Only Reference Art (Low–Medium):** Only `1280px` PNGs exist; responsive behavior below `1024px` (including the mobile `drawer-left`) must be verified directly in code/browser.
7. **Accuracy of Credentials (Low–Medium):** Training courses (`RHCSA`, `IT Essentials` from CSL Academy) must remain clearly labeled as _completed online training courses_, not official vendor certifications, matching the explicit note in `about.html`.

### Recommendations (Prioritized)

1. **Confirm requirements & branding first:** Document approved scope, target audience, stack (e.g., Next.js / Astro / Vite + Tailwind v3/v4 build), hosting target, and clarify the `Mahi's Portfolio` vs. `Atikur Rahman` naming.
2. **Initialize Git & project scaffolding:** Set up `.git`, `.gitignore`, `README.md`, and the chosen framework with a real Tailwind build pipeline (migrating the 29 verified design tokens, radii, spacing, typography, and motion config—fixing `JetBrains Mono` fallback to `'monospace'`).
3. **Collect real client content & media:** Gather final email, phone (optional), GitHub URL, LinkedIn URL, CV PDF (if desired), portrait photo, and real lab/project screenshots or verified architecture diagrams to replace all placeholders.
4. **Decide contact form delivery:** Choose a real submission mechanism (e.g., serverless endpoint, Resend, Formspree, EmailJS) with spam protection, server-side validation, and proper error/success states matching `ui-state-library.html`.
5. **Consolidate shared layout & components:** Build single-source-of-truth Header (with mobile drawer), Footer (reconciling `bg-surface` vs. `bg-surface-container`), Button, Card, Badge, Breadcrumb, and Empty/Loading/Error components, and reconcile component naming with `design-system.md`.
6. **Update `docs/design/design-system.md` (when approved):** Remove or update broken `@components/*.html` references and document the approved hero topology monitor widget and `Download CV` placement decision.
7. **Plan responsive & accessibility QA:** Test across desktop (`1280px+`), tablet (`768px`), and mobile (`375px`), verify WCAG AA contrast, keyboard focus rings, `prefers-reduced-motion`, semantic landmarks, and broken-link checks before launch.
