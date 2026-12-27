# Component Architecture Specification

**Project:** Mahi's Portfolio  
**Document Path:** `docs/architecture/COMPONENT_ARCHITECTURE.md`  
**Date:** 2026-12-27  
**Baseline:** `docs/architecture/FRONTEND_ARCHITECTURE.md`, `docs/architecture/DESIGN_SYSTEM.md`, `docs/quality/DESIGN_AUDIT.md`  
**Note:** Architecture design only — no components implemented yet. Reconciles component naming drift between `docs/design/design-system.md` (missing `@components/*.html`) and the actual HTML prototypes.

---

## 1. Component Layering & Composition

```mermaid
flowchart TD
    Pages["src/app/**/page.tsx (Server Pages)"] --> Layout["layout/ (Header, Footer, Drawer, Breadcrumb, SkipLink, Container)"]
    Pages --> Features["sections/ (TopologyMonitor, ProjectFilterGrid, CaseStudyGallery, ContactForm)"]
    Layout --> UI["ui/ (Button, Card, Badge, SectionHeader, EmptyState, MediaFrame)"]
    Features --> UI
```

- **Strict Rule:** `ui/` primitives know nothing about portfolio business data (`src/data/*`). They receive pure props only.
- **Server-First:** Only 4 interactive components carry `'use client'` (`MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`).

---

## 2. Layout Components (`src/components/layout/`)

| Component | Type | Responsibility | Key Props | Responsive Behavior |
| --- | --- | --- | --- | --- |
| **`Container`** | Server | Centered `max-w-7xl` wrapper with standard horizontal padding. | `children`, `className?`, `as?` (`'div' \| 'section'`) | `16px` mobile → `24px` tablet → `32px` desktop padding. |
| **`SkipLink`** | Server | Hidden-until-focused keyboard link jumping to `#main-content`. | `targetId?` (default `'main-content'`) | Full keyboard accessibility on all viewports (`A11Y-003`). |
| **`Header`** | Server | Sticky `h-16` top bar with monogram brand mark, desktop inline nav (`6` links), `Contact Me` CTA, and `MobileDrawer` trigger. | `profile` (name, monogram, subtitle), `navItems`, `ctaHref` | Desktop (`>= 1024px`): inline nav + CTA. `< 1024px`: compact bar + hamburger trigger. |
| **`MobileDrawer`** | Client | Accessible slide-out left navigation drawer (`drawer-left`) with backdrop, close button, Escape handling, focus trap, active-link state (`aria-current="page"`). | `items`, `brandName`, `open`/`onClose` or self-contained trigger | Active only `< 1024px`; locks body scroll while open. |
| **`Footer`** | Server | Single canonical global footer (reconciling `DA-01`: 4-col `global-footer.png` vs. 3-col embedded footer). | `profile`, `navLinks`, `focusAreas?`, `contact`, `socials` | Multi-column on desktop (`>= 768px`/ `lg:`), cleanly stacked on mobile (`< 640px`). |
| **`Breadcrumb`** | Server | Hierarchical trail (`Home / <Page>` or `Home / Projects / <Title>`) with `<nav aria-label="Breadcrumb">`. | `items: { label: string; href?: string }[]` | Wraps cleanly on narrow screens with truncated/flowing final item. |

---

## 3. Core Reusable UI Primitives (`src/components/ui/`)

| Component | Type | Responsibility | Props & Variants | Responsive Behavior |
| --- | --- | --- | --- | --- |
| **`Button`** | Server | Unified link (`<Link>`/`<a>`) or `<button>` styling matching `ui-state-library.png`. | `variant`: `'primary' \| 'outline' \| 'ghost'`; `size`: `'sm' \| 'md' \| 'lg'`; `icon?`; `iconPosition?`: `'left' \| 'right'`; `disabled?`; `loading?`; `href?` | Minimum `40px`–`44px` tap target height on mobile; full-width option inside mobile drawer/forms. |
| **`Card`** | Server | Standard dark elevated container (`bg-surface-container border border-outline`). | `variant`: `'default' \| 'interactive' \| 'highlighted' \| 'selected'`; `padding`: `'md' \| 'lg'`; `radius`: `'md' \| 'lg'`; `as?` | Uniform `24px` padding (`p-gutter-lg`) on desktop, scales to `16px` (`p-gutter-md`) on compact mobile if needed. |
| **`Badge`** | Server | Monospace technical chips, uppercase status pills, numeric indicators. | `variant`: `'neutral' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'error'`; `dot?`; `size`: `'sm' \| 'md'` | Wraps gracefully inside `flex-wrap gap-2` tag rows. |
| **`SectionHeader`** | Server | Eyebrow + heading (`h1`/`h2`) + optional description (`max-w-prose`). Single place to control numbered vs. unnumbered eyebrows (`DA-03`). | `eyebrow?`, `index?`, `title`, `description?`, `as?`: `'h1' \| 'h2'`, `align?`: `'left' \| 'center'`, `action?` | Scales `display-lg`/`headline-lg` down to `-mobile` tokens below `640px`. |
| **`MediaFrame`** | Server | Displays real image (`src` present) with `aspect-*` framing, or honest labeled placeholder frame when `src` is `null` (never broken `<img>`). | `src?: string \| null`, `alt`, `aspect`: `'portrait' \| 'video' \| 'wide'`, `placeholderLabel`, `fallbackIcon?` | Fluid width (`w-full`) preserving aspect ratio with zero CLS. |
| **`EmptyState`** | Server | Shared panel for `0 MATCHES_FOUND`, `Case Study Not Found`, global 404, and `CV Pending`. | `codeLabel`, `title`, `description`, `actionLabel?`, `onAction?` / `actionHref?`, `tone?`: `'neutral' \| 'warning' \| 'error'` | Centered card with responsive padding and stacked button on mobile. |

> **Reconciliation Note:** Prototype `data-component-id` names (`infrastructure-topology`, `card-certification`, `card-education`, `card-timeline`, `state-empty`) map cleanly onto these components (`TopologyMonitor`, `Card` + `Badge`, `EmptyState`).

---

## 4. Feature / Section Components (`src/components/sections/`)

| Component | Type | Route(s) | Responsibility | Props | Responsive Behavior |
| --- | --- | --- | --- | --- | --- |
| **`TopologyMonitor`** | Server | `/` | Home hero `infra-lab // topology-monitor` visual card displaying VLAN nodes and status summary *(subject to `DA-04` review regarding `> systemctl status` line)*. | `nodes`, `statusText` | Side-by-side right column on `lg:`; stacks cleanly below hero CTAs on tablet/mobile. |
| **`ProjectDiagram`** | Server | `/projects`, `/projects/[slug]` | Structured visual node-flow diagram preview for each of the 4 lab projects (`LAB_01`–`LAB_04`) using pure HTML/CSS or inline SVG. | `project` (`codeLabel`, `diagramNodes`, `metaLeft`, `metaRight`, `screenshotSrc?`) | Compact horizontal flex/grid inside card header; stacks node labels neatly at `360px`. |
| **`ProjectCard`** | Server | `/`, `/projects` | Composes `Card` + `ProjectDiagram`/`MediaFrame` + `Badge` tags + `View Details →` link to `/projects/[slug]`. | `project`, `compact?` (Home teaser vs. full Projects card) | 1-col mobile, 2-col desktop (`grid-cols-1 md:grid-cols-2`). |
| **`ProjectFilterGrid`** | Client | `/projects` | Manages active category filter state (`All Projects`, `Linux & Servers`, `Networking`, `Virtualization`, `IT Infrastructure`), live result count (`SHOWING X OF Y LABS`), `ProjectCard` grid, and `EmptyState` (`0 MATCHES_FOUND` + `Reset filters`). | `projects: Project[]`, `categories: FilterOption[]` | Filter chips wrap smoothly with `flex-wrap gap-2` (or horizontal scroll without page overflow). |
| **`CaseStudyGallery`** | Client | `/projects/[slug]` | Interactive slide viewer showing 1 active slide (real image or labeled placeholder frame) + 3 selectable thumbnail buttons with `aria-pressed`/active border. | `slides: GallerySlide[]` | Main frame full-width `aspect-video`; thumbnails 3-col grid on tablet/desktop, compact 3-col or scrollable row on mobile. |
| **`ContactForm`** | Client | `/contact` | Controlled 5-field inquiry form (`Full Name`, `Email Address`, `Subject`, `Inquiry Type`, `Message`) with pure TS validation, summary banner, field-level `aria-describedby` errors, `aria-invalid`, and approved frontend-only submission flow (`DA-06`). | `mode`: `'mailto' \| 'preview'` *(final mode per `DA-06`)*, `recipientEmail?` | 2-col row for Name/Email & Subject/Inquiry Type on `sm:`+; 1-col stacked on mobile. |

---

## 5. Composition Patterns & Accessibility Built-In

- **Every interactive card** either wraps a single primary `<Link>` inside or puts clear focus styling on its action link (avoid nested interactive elements like `<button>` inside `<a>`).
- **Heading hierarchy:** Only the page hero / `SectionHeader as="h1"` renders `<h1>`; all section headers render `<h2>`; card titles render `<h3>`.
- **No prop drilling bloat:** Each server `page.tsx` imports only its slice from `src/data/*.ts` and passes typed props directly to components.
- **Zero component duplication:** Footer, Header, Buttons, Badges, Cards, and Empty States live in one canonical file each.

---

## 6. Pending Design-System Approvals (`[REVIEW]`)

| Ref | Item | Impact on Component Spec |
| --- | --- | --- |
| **`DA-01`** | 4-column `global-footer.png` vs. 3-column embedded footer | Finalizes `Footer` columns and `focusAreas` prop. |
| **`DA-03`** | Numbered (`01 //`) vs. unnumbered section eyebrows | Finalizes `SectionHeader` `index` prop usage. |
| **`DA-04`** | Keep or simplify `TopologyMonitor` `> systemctl status` line | Finalizes `TopologyMonitor` markup. |
| **`DA-05`** | Inline SVG lab diagrams & portrait monogram fallback | Finalizes `MediaFrame` / `ProjectDiagram` fallback visuals. |
| **`DA-06`** | `/contact` frontend-only submission mode | Finalizes `ContactForm` `mode` prop and success banner copy. |
| **`DA-08`** | Stronger form input borders & lighter error tint | Finalizes `ContactForm` input/error token classes. |
| **`Q-10`** | Confirm `lucide-react` stroke weight (`1.75` vs `2`) | Finalizes icon convention across all components. |
