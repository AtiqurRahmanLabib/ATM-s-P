# Design Quality Audit

**Project:** Mahi's Portfolio  
**Document Path:** `docs/quality/DESIGN_AUDIT.md`  
**Audit Date:** 2026-12-27  
**Scope:** Full visual, UX, responsive, component, state, and accessibility audit of all assets in `docs/design/` compared against `docs/requirements/PROJECT_BRIEF.md`. No original design files were modified and no implementation has started.

---

## Executive Summary

The design system establishes a cohesive, high-contrast **Dark Infrastructure Technology** identity that fits an IT Support & Junior System Engineer portfolio well. All **8 core pages** exist visually and structurally in desktop form (`1280px` wide), typography and color contrast are strong across all text tokens (every measured text pair passes WCAG AA, most exceeding `7:1`), and the prototypes maintain disciplined restraint without neon/gaming clutter.

However, **significant pre-implementation gaps** remain before engineering can faithfully build to production:
- **Zero tablet or mobile PNG mockups** exist (only `1280px` desktop captures).
- **Major layout divergence** between `global-footer.png`/`global-footer.html` (4-column layout with `AR` badge) and the embedded footers on all 8 pages (3-column layout with status dot).
- **Missing real content & visual assets** (portrait, 4 project card screenshots, 12 case-study gallery screenshots, email, phone, GitHub/LinkedIn URLs, CV PDF).
- **No `skip-to-content` link**, **no `prefers-reduced-motion` rules**, **`JetBrains Mono` falls back to `sans-serif`**, and **form input border contrast** (`#1D293B` on `#090E17`) is only `1.32:1`.
- **Frontend-only Next.js constraint:** The contact form's *"Backend pending"* message must be resolved to match the confirmed no-backend/no-database architecture.

---

## 1. Design Inventory

All 23 files inside `docs/design/` were inspected (1 spec + 11 PNG mockups + 11 HTML prototypes):

| Asset | Mockup (PNG) | Prototype (HTML) | Role | Viewport Captured |
| --- | --- | --- | --- | --- |
| Design System | — | `design-system.md` (237 lines) | Tokens, typography, spacing, motion, voice | N/A |
| Home | `home.png` (`1280×5424`) | `home.html` (919 lines) | Landing page | Desktop (`1280px`) |
| About | `about.png` (`1280×3365`) | `about.html` (671 lines) | Background, education, training, learning | Desktop (`1280px`) |
| Technical Skills | `skills.png` (`1280×3049`) | `skills.html` (642 lines) | 8 skill categories, ongoing study, soft skills | Desktop (`1280px`) |
| Experience | `experience.png` (`1280×2592`) | `experience.html` (553 lines) | Shohoz.com internship & practical areas | Desktop (`1280px`) |
| Projects | `projects.png` (`1280×2500`) | `projects.html` (654 lines) | Filterable grid of 4 technical labs | Desktop (`1280px`) |
| Project Case Study | `project-case-study.png` (`1280×4495`) | `project-case-study.html` (1,075 lines) | Dynamic 4-project template + gallery | Desktop (`1280px`) |
| Services | `services.png` (`1280×3399`) | `services.html` (649 lines) | 10 services, focus areas, 4-step process | Desktop (`1280px`) |
| Contact | `contact.png` (`1280×1780`) | `contact.html` (614 lines) | Direct channels, inquiry form, location | Desktop (`1280px`) |
| Global Header | `global-header.png` (`1280×1024`) | `global-header.html` (263 lines) | Desktop sticky header + `390px` compact bar + drawer | Desktop + Mobile preview |
| Global Footer | `global-footer.png` (`1280×1024`) | `global-footer.html` (202 lines) | 4-column standalone footer preview | Desktop (`1280px`) |
| UI State Library | `ui-state-library.png` (`1280×3199`) | `ui-state-library.html` (489 lines) | Interactive/form/media/edge state matrix | Desktop (`1280px`) |

---

## 2. Completed Requirements (Design vs. `PROJECT_BRIEF.md`)

| Area | Evaluation | Status |
| --- | --- | --- |
| **Page & Section Completeness** | All 8 required pages (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/projects/[slug]`, `/services`, `/contact`) are visually designed with complete section hierarchies and CTAs. | **Complete (Desktop)** |
| **Dark Technology Identity** | Consistent deep navy canvas (`#090E17`), elevated slate surfaces (`#111C2C`, `#17253A`), crisp 1px borders (`#1D293B`), electric cyan accent (`#16B8C9`), and restrained blue accent (`#3B82F6`). No neon/gaming excess or cluttered glassmorphism. | **Strong** |
| **Color Token Parity** | All 29 YAML color tokens in `design-system.md` match the identical `tailwind.config` across all 11 HTML files. | **Verified** |
| **Typography System** | Clear 3-family hierarchy (`Space Grotesk` headings, `Inter` body, `JetBrains Mono` technical metadata/eyebrows/tags) with defined mobile counterparts (`display-lg-mobile`, `headline-lg-mobile`). | **Complete (1 fallback bug noted below)** |
| **Spacing & Grid System** | Consistent `max-w-7xl` (`1280px`) container, 8px base spacing tokens (`gutter-xs`–`section-lg`), and clean vertical rhythm across pages. | **Strong** |
| **Credential Accuracy** | `about.png`/`about.html` explicitly distinguish CSL Academy *completed online training courses* (`RHCSA`, `IT Essentials`) from official vendor certifications, and separate *Currently Learning* tracks (CCNA, MikroTik, Proxmox, Ansible). | **Compliant** |
| **Text Contrast (WCAG AA)** | Verified contrast ratios for all text tokens: `text-primary` on surface (`18.47:1`), on card (`16.37:1`); `text-secondary` on surface (`7.54:1`), on card (`6.68:1`); `primary` cyan on surface (`8.04:1`), on card (`7.12:1`); `on-primary` on CTA (`8.04:1`); `secondary` blue on card (`4.66:1`); `error` on card (`4.55:1`). | **AA Pass (all text pairs)** |
| **Semantic Structure & Focus** | Every page file contains exactly `1` `<h1>`, `1` `<main>`, and extensive `focus-visible:` utilities (`49`–`82` occurrences per page). | **Strong baseline** |
| **UI State Matrix** | `ui-state-library.png` covers button, nav, card, form validation, media loading/missing, 404 case study, empty project filter, CV-pending, and readable-measure states. | **Well-defined** |

---

## 3. Missing Screens, Assets & States

### Missing Responsive Mockups
- **Tablet views (`768px` / `640px–1023px`):** 0 PNG mockups for any page.
- **Mobile full-page views (`390px` / `360px`):** 0 PNG mockups for pages (only compact header bar + slide-out drawer appear inside `global-header.png`). Note: HTML prototypes *do* include responsive Tailwind classes (`sm:`, `md:`, `lg:`), so responsive behavior exists in markup but has no visual sign-off reference.

### Missing Real Visual Assets & Content
- **Portrait / Headshot:** Missing on `home.png` and `about.png` (labeled placeholder).
- **Project Screenshots:** Missing on all 4 cards in `home.png` / `projects.png` and all 12 gallery slides (3 per project) in `project-case-study.png`.
- **Contact Data:** Email, phone, GitHub URL, and LinkedIn URL are all placeholders on `contact.png` and footers.
- **CV / Resume PDF:** Missing; `Download CV` button is absent from header/hero/about (consistent with `ui-state-library.html` pending state).
- **Favicon & Social Preview (OG Image):** No browser tab icon, logo mark export (SVG/PNG), or Open Graph share image exists.

### Missing Interactive & System States
- **Mobile Drawer Interaction on Pages:** Slide-out drawer is previewed in `global-header.png`, but no full-page overlay/backdrop screenshot or focus-trap specification exists.
- **Case Study Secondary Bar on Mobile:** `project-case-study.png` renders a second top bar (`CASE STUDY TEMPLATE // SELECT PROJECT` + 4 pills) beneath the sticky header; mobile wrapping/scroll behavior is undocumented.
- **Contact Form No-Backend States:** `contact.png` shows *"UI preview · Backend pending"*. Missing final UX for confirmed frontend-only delivery (e.g., `mailto:` draft launch confirmation, copy-email helper feedback, or third-party form API rate-limit/network error state).
- **Skip-to-Content Link & Focus State:** Absent across all 11 HTML files.
- **`prefers-reduced-motion` Styles:** Mentioned in `design-system.md` but absent from all HTML files (`ui-state-library.html` contains 4 `animate-*` elements with no `motion-reduce:` guard).
- **Design System Component Files:** All 10 `@components/*.html` sticker-sheet files referenced in `design-system.md` are missing from the repository.

---

## 4. Inconsistencies & Design Drift

| # | Severity | Issue | Verified Evidence |
| --- | --- | --- | --- |
| **1** | **High** | **Conflicting Footer Layouts** | `global-footer.png` / `global-footer.html` is a **4-column** layout (`AR` badge + paragraph, `QUICK LINKS`, `TECHNICAL FOCUS`, `CONNECT`, `bg-surface-container` icons, `Portfolio · Dhaka, Bangladesh`). Every single page (`home`, `about`, `skills`, `experience`, `projects`, `project-case-study`, `services`, `contact`) embeds a **different 3-column** layout (dot `• Atikur Rahman` with no `AR` badge, 2-col `PAGES`, `CONTACT & LINKS`, `bg-surface` icons, `Dhaka, Bangladesh`). |
| **2** | **High** | **Brand Name vs. Project Name** | Workspace & brief are named `Mahi's Portfolio`; every design screen displays **Atikur Rahman** (`AR`). |
| **3** | **Medium** | **Section Eyebrow Numbering Drift** | `home`, `about`, and `experience` use numbered mono eyebrows (`01 // ABOUT_ME`, `02 // FOCUS_AREAS`, etc.). `skills`, `projects`, `project-case-study`, `services`, and `contact` use **unnumbered** eyebrows (`PRACTICAL SKILLS`, `HANDS-ON EXPERIENCE`, `DIRECT CHANNELS`, etc.). |
| **4** | **Medium** | **Header CTA Target & Label Variance** | `contact.html` points header CTA to `#contact-form`; all other pages point to `#contact`. `global-header.png` / `home.png` use `Contact Me` (no icon), while bottom page CTAs use `mail Contact Me` (with icon). |
| **5** | **Medium** | **Low Form Field Border Contrast** | `outline` (`#1D293B`) against `surface` (`#090E17`) is **`1.32:1`**. Fine for decorative card framing alongside tonal fills, but weak for empty form input/select/textarea boundaries on `/contact` (WCAG 1.4.11 non-text UI recommends `3:1` where boundary defines the control). |
| **6** | **Medium** | **Hero Topology Monitor vs. Spec** | `design-system.md` advises against *"fake terminal screenshots"*, yet `home.png` hero includes an `infra-lab // topology-monitor` widget with a `> systemctl status nginx smbd nfs-server` readout. |
| **7** | **Low** | **Monospace Font Fallback Bug** | Every HTML `tailwind.config` defines `'label': ['"JetBrains Mono"', 'sans-serif']` instead of `'monospace'`. |
| **8** | **Low** | **Prototype Viewport Artifact** | All 8 page HTML files apply `min-h-[1024px]` (`data-stitch-vh="min-h-[1024px]===min-h-screen"`). |
| **9** | **Low** | **Component ID Drift** | `design-system.md` lists IDs (`badge-numeric`, `infrastructure-default`, `card-interactive`) that differ from HTML `data-component-id` attributes (`infrastructure-topology`, `card-certification`, `card-education`, `card-timeline`, `button-outline`, `state-empty`). |
| **10** | **Low** | **Home vs. Services Card Scope** | `home.png` shows 7 service teaser cards; `services.png` expands to 10 cards (split OS installs, Apache/WordPress, Samba/NFS). Acceptable as summary vs. detail, worth aligning naming cleanly. |
| **11** | **Low** | **No-Backend Notice Copy** | `contact.png` copy reads *"UI preview · Backend pending"* and *"Connect a backend endpoint or email service"*, which contradicts the confirmed **no-backend** requirement unless replaced with a clear frontend-only delivery method. |

---

## 5. Recommended Corrections (Before / During Implementation)

1. **Standardize on One Canonical Footer:** Choose either the **4-column** `global-footer.png` (recommended for richer desktop balance and brand consistency via the `AR` badge) or the **3-column** embedded footer, and build one shared React `<Footer />` component.
2. **Unify Eyebrow Convention:** Either remove numbering on all pages or apply consistent `01 // SECTION_NAME` numbering across every page for cohesive systems-console polish.
3. **Strengthen Form Control Boundaries:** For inputs, selects, and textareas on `/contact`, raise default border visibility using `outline-variant` (`#263142`) or a subtle slate border (`#334155`–`#475569`) so controls stand out clearly before focus while staying dark-tech and restrained.
4. **Add Accessibility Baseline:**
   - Add a `Skip to main content` link at the top of the shared layout.
   - Add `motion-reduce:animate-none` / `motion-reduce:transition-none` (or global `@media (prefers-reduced-motion: reduce)`) to all animations and transitions.
   - Keep `error` text legible (`#EF4444` on `#111C2C` is `4.55:1` — close to the floor; consider `#F87171` for inline form error text for comfortable margin).
   - Ensure the mobile drawer implements keyboard focus trapping, Escape-to-close, `aria-expanded`, and body scroll lock.
5. **Fix Config & Prototype Artifacts in Next.js:**
   - Set `'JetBrains Mono'` fallback to `'monospace'` in Tailwind config / `next/font/google`.
   - Replace `min-h-[1024px]` with `min-h-screen`.
   - Replace all hash links (`#about`, `#projects`, etc.) with real Next.js `<Link>` routes (`/about`, `/projects`, `/projects/[slug]`, etc.).
   - Convert the `project-case-study.png` secondary switcher bar into clean horizontal scroll (`overflow-x-auto`) or a compact dropdown on mobile, and prevent overlapping sticky headers (`top-16`).
6. **Align Contact Form UX with No-Backend Constraint:** Remove *"Backend pending"* phrasing and design clear confirmation/fallback feedback matching the approved client-only delivery method.
7. **Verify Responsive Layouts Directly in Code:** Because tablet/mobile PNGs are absent, run structured visual checks at `360px`, `390px`, `768px`, `1024px`, and `1280px`/`1440px` during implementation QA.
8. **Clean Up `design-system.md`:** Once decisions below are approved, remove broken `@components/*.html` links and sync component naming with the actual Next.js component library.

---

## 6. Questions Requiring Client Approval

| ID | Decision Required | Options / Impact |
| --- | --- | --- |
| **DA-01** | **Footer variant:** Keep the **4-column** `global-footer.png` (with `AR` badge + Technical Focus column) or the **3-column** embedded page footer? | Global visual consistency across all 8 pages |
| **DA-02** | **Branding name:** Keep **Atikur Rahman (`AR`)** across all screens, or update displayed name/monogram to match `Mahi's Portfolio`? | Header, Hero, About, Copyright, OG tags |
| **DA-03** | **Section eyebrow numbering:** Use `01 // ...` numbered eyebrows everywhere, or unnumbered eyebrows everywhere? | Cross-page typographic consistency |
| **DA-04** | **Hero `infra-lab // topology-monitor` widget:** Approve keeping the stylized monitor card (including the `> systemctl status` line) despite `design-system.md`'s *"no fake terminal screenshots"* note, or simplify it to pure architecture nodes? | Home hero visual fidelity |
| **DA-05** | **Placeholder visuals until photos arrive:** Approve using clean **inline SVG infrastructure diagrams** for the 4 project cards/galleries and an intentional **monogram/minimal frame** for the portrait slot until real media is supplied? | Eliminates ugly "pending" text boxes at launch |
| **DA-06** | **Contact form UX (no backend):** Approve using (a) pre-filled `mailto:` draft + Copy Email button, (b) a zero-backend third-party endpoint (e.g., Formspree/Web3Forms), or (c) clearly labeled demo/preview state? | Final `/contact` copy & states |
| **DA-07** | **CV Download button placement:** Confirm keeping it hidden until a PDF is provided, and confirm target placement once ready (Hero, About, Header, or all)? | Header/Hero layout spacing |
| **DA-08** | **Form border & error shade tweaks:** Approve slightly brighter default input borders (for `>= 3:1` contrast) and slightly lighter inline error text on cards? | Visual polish & WCAG margin |
