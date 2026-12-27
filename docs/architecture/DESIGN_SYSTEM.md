# Frontend Design System Specification

**Project:** Mahi's Portfolio  
**Document Path:** `docs/architecture/DESIGN_SYSTEM.md`  
**Date:** 2026-12-27  
**Source of Truth:** `docs/design/design-system.md` (verified 1:1 parity with `tailwind.config` across all 11 HTML prototypes in `docs/design/html/`) and `docs/quality/DESIGN_AUDIT.md`.  
**Constraint:** Dark-only infrastructure technology theme. Do not modify original Stitch design values; unresolved items are explicitly tagged `[REVIEW]`.

---

## 1. Color Tokens

All 29 verified color tokens (mode-invariant dark theme):

| Category | Token Name | Hex | Usage | Verified Contrast |
| --- | --- | --- | --- | --- |
| **Canvas / Base** | `deep-navy` / `surface` | `#090E17` | Document body, recessed diagram/code wells | — |
| **Elevated Surface** | `elevated-card` / `surface-container` / `surface-variant` | `#111C2C` | Cards, drawers, nav/footer surfaces | — |
| **Interactive Surface** | `surface-container-high` | `#17253A` | Hover states, nested containers, active nav tile | — |
| **Borders** | `border-slate` / `outline` | `#1D293B` | Standard 1px structural framing | `1.32:1` on `#090E17` *(decorative; `[REVIEW: DA-08]` for form inputs)* |
| **Subtle Border** | `outline-variant` | `#263142` | Secondary dividers / nested borders | `[REVIEW: DA-08]` |
| **Primary Accent** | `electric-cyan` / `primary` | `#16B8C9` | Primary CTAs, active nav, focus rings, key links | `8.04:1` on `#090E17` · `7.12:1` on `#111C2C` (AA) |
| **On Primary** | `on-primary` | `#090E17` | Text/icon on solid `#16B8C9` buttons | `8.04:1` on `#16B8C9` (AA) |
| **Primary Container** | `primary-container` | `#00363C` | Monogram badge (`AR`), tinted icon wells | — |
| **On Primary Container** | `on-primary-container` | `#92F1FF` | Hover state for primary CTA / text on `#00363C` | `10.2:1` on `#00363C` (AA) |
| **Secondary Accent** | `accent-blue` / `secondary` | `#3B82F6` | Secondary technical badges, informational highlights | `5.25:1` on `#090E17` · `4.66:1` on `#111C2C` (AA) |
| **On Secondary** | `on-secondary` | `#090E17` | Text on solid `#3B82F6` | — |
| **Secondary Container** | `secondary-container` | `#002E6A` | Secondary tinted icon wells / containers | — |
| **On Secondary Container** | `on-secondary-container` | `#D8E2FF` | Text/icon inside `#002E6A` | — |
| **Primary Text** | `text-primary` / `on-surface` | `#F8FAFC` | Headings, high-emphasis copy | `18.47:1` on `#090E17` · `16.37:1` on `#111C2C` (AA) |
| **Secondary Text** | `text-secondary` / `on-surface-variant` | `#94A3B8` | Body descriptions, muted labels, inactive nav | `7.54:1` on `#090E17` · `6.68:1` on `#111C2C` (AA) |
| **Semantic: Success** | `success` / `on-success` | `#10B981` / `#002113` | Online status dots, validation passed | `7.62:1` on `#090E17` (AA) |
| **Semantic: Warning** | `warning` / `on-warning` | `#F59E0B` / `#2A1700` | Disclaimers, pending/missing image indicators | `9.0:1` on `#090E17` (AA) |
| **Semantic: Error** | `error` / `on-error` | `#EF4444` / `#410004` | Validation error text/borders, 404 badges | `5.13:1` on `#090E17` · `4.55:1` on `#111C2C` *(tight margin; `[REVIEW: DA-08]`)* |

> **Unresolved Color Review (`DA-08`):** Form input default border (`#1D293B` → stronger slate option like `#334155`–`#475569`) and inline error text shade on `#111C2C` cards require client approval before altering any token.

---

## 2. Typography Scale

Three font families loaded via `next/font/google` (CSS variables mapped in Tailwind):

| Role | Family | Weights | CSS Fallback |
| --- | --- | --- | --- |
| **Display / Headline / Title** | `Space Grotesk` | `600`, `700` | `sans-serif` |
| **Body / UI Labels** | `Inter` | `400`, `500` | `sans-serif` |
| **Technical Labels / Code** | `JetBrains Mono` | `500` | **`monospace`** *(fixes prototype `sans-serif` fallback bug)* |

### Verified Scale Tokens

| Token | Family | Size | Weight | Line Height | Letter Spacing | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `display-lg` | Space Grotesk | `48px` | `700` | `56px` | `-0.96px` | Hero `<h1>` (`>= 640px`) |
| `display-lg-mobile` | Space Grotesk | `32px` | `700` | `38px` | `-0.64px` | Hero `<h1>` (`< 640px`) |
| `headline-lg` | Space Grotesk | `36px` | `600` | `44px` | `-0.54px` | Page/Section `<h1>`–`<h2>` (`>= 640px`) |
| `headline-lg-mobile` | Space Grotesk | `28px` | `600` | `34px` | `-0.42px` | Page/Section `<h1>`–`<h2>` (`< 640px`) |
| `headline-md` | Space Grotesk | `24px` | `600` | `32px` | `-0.24px` | Sub-section headings |
| `title-lg` | Space Grotesk | `20px` | `600` | `28px` | `-0.1px` | Feature/Project card titles |
| `title-md` | Space Grotesk | `16px` | `600` | `24px` | `0px` | Standard card titles, header brand |
| `body-lg` | Inter | `16px` | `400` | `26px` | `0px` | Lead descriptions (`max-w-prose` readable measure) |
| `body-md` | Inter | `14px` | `400` | `22px` | `0px` | Card copy, form inputs, timelines |
| `label-lg` | Inter | `14px` | `500` | `20px` | `0.1px` | Navigation links, buttons, form labels |
| `label-md` | JetBrains Mono | `12px` | `500` | `16px` | `0.6px` | Tech chips, monograms, metadata values |
| `label-sm` | JetBrains Mono | `12px` | `500` | `16px` | `0.8px` | Uppercase section eyebrows, status pills, copyrights |

> **Typography Review (`DA-03`):** `home`, `about`, and `experience` use numbered eyebrows (`01 // ABOUT_ME`), whereas `skills`, `projects`, `project-case-study`, `services`, and `contact` use unnumbered eyebrows. Standardize via `SectionHeader` once approved.

---

## 3. Spacing System

Strict `8px` base rhythm with a `4px` micro-step (verified from `design-system.md` and `tailwind.config`):

| Token | Value | Primary Usage |
| --- | --- | --- |
| `gutter-xs` | `4px` | Micro icon-to-label alignment, tight vertical offsets |
| `gutter-sm` | `8px` | Compact tag gaps, header icon cluster |
| `gutter-md` | `16px` | Mobile page padding, mobile grid gap, form field gaps |
| `gutter-lg` | `24px` | Desktop/tablet grid gap, internal card padding, tablet page padding |
| `gutter-xl` | `32px` | Desktop horizontal page padding, wide section internal gaps |
| `section-sm` | `48px` | Compact section separation / mobile vertical rhythm |
| `section-md` | `64px` | Standard section separation |
| `section-lg` | `96px` | Major landing-page section separation |
| `page-margin` | `24px` | Standard outer margin token |

---

## 4. Layout & Container Rules

- **Max Container Width:** `max-w-7xl` (`1280px`), horizontally centered (`mx-auto`).
- **Horizontal Padding:** `px-gutter-md` (`16px`) on mobile → `sm:px-gutter-lg` (`24px`) on tablet → `lg:px-gutter-xl` (`32px`) on desktop.
- **Header Height:** Sticky top bar at `h-16` (`64px`), `z-40`, `bg-surface` with `border-b border-outline`.
- **Readable Text Measure:** Long descriptions and case-study prose constrained with `max-w-prose` (`45–75` characters/line, verified in `ui-state-library.html`).
- **Document Height:** Use `min-h-screen` on page wrappers (replacing prototype `min-h-[1024px]`).
- **Secondary Bar Offset (`/projects/[slug]`):** When a project switcher strip is present, position below `h-16` (`top-16`) or inline non-sticky on mobile with `overflow-x-auto` to prevent header overlap.

---

## 5. Breakpoints

Verified from `design-system.md` (matches Tailwind defaults):

| Tier | Width Range | Grid Columns | Gutter / Page Padding | Navigation Mode |
| --- | --- | --- | --- | --- |
| **Mobile** | `< 640px` *(test down to `360px`)* | `4-col` / single-column stack | `16px` / `16px` | Compact header + `drawer-left` |
| **Tablet** | `640px – 1023px` (`sm:`–`md:`) | `8-col` (typical 2-col cards) | `24px` / `24px` | Compact header + `drawer-left` |
| **Desktop** | `>= 1024px` (`lg:`+) | `12-col` (2/3/4-col cards) | `24px` / `32px` | Inline 6-link nav + `Contact Me` CTA |

> **Verification Note:** Because no tablet/mobile PNG mockups were provided in `docs/design/`, final spacing adjustments below `1024px` must be verified during implementation QA (`360px`, `390px`, `768px`).

---

## 6. Border & Radius Rules

### Border Rules
- **Structural Framing:** `1px solid #1D293B` (`border border-outline`) on cards, navbars, footers, badges, and containers.
- **Interactive Hover Border:** Transitions to `border-primary` (`#16B8C9`) on clickable cards/links/buttons.
- **Active Nav Indicator:** Bottom `border-b-2 border-primary` on desktop active link; filled `bg-surface-container-high` row on mobile drawer.
- **Keyboard Focus Ring:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface`.

### Corner Radii Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `sm` | `4px` | Technical tags, chips, focus outlines |
| `DEFAULT` | `8px` | Buttons, inputs, selects, textareas, monogram/icon boxes |
| `md` | `12px` | Standard cards (Skills, Services, Experience, Education, Contact) |
| `lg` | `16px` | Feature containers (Project cards, Topology Monitor, Gallery frame) |
| `xl` | `20px` | Reserved / large callout containers |
| `full` | `9999px` | Live status dots, pill badges |

---

## 7. Shadows, Elevation & Motion Effects

### Elevation Philosophy
- **No heavy drop shadows or excessive glassmorphism.** Hierarchy comes from **tonal surface stepping** (`#090E17` → `#111C2C` → `#17253A`) paired with `1px` borders.
- **Explicit Exclusions (`design-system.md`):** Avoid neon gaming glows, excessive gradients, unnecessary blur, and fake terminal screenshots. *(Note: Home hero `infra-lab // topology-monitor` widget with `> systemctl status` readout is flagged for review under `DA-04`.)*

### Motion Tokens
| Token | Duration | Delay | Timing Function | Allowed Properties |
| --- | --- | --- | --- | --- |
| `state-change` | `120ms` | `0ms` | `ease-out` | `color`, `background-color`, `border-color`, `opacity` |
| `surface-enter` | `220ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | `transform`, `opacity` |
| `surface-exit` | `150ms` | `0ms` | `cubic-bezier(0.3, 0, 1, 1)` | `transform`, `opacity` |

- **Reduced Motion:** All transitions and any status-dot pulse must respect `prefers-reduced-motion: reduce` (`motion-reduce:animate-none`, `motion-reduce:transition-none`).

---

## 8. Icon Conventions

- **Proposed Library:** `lucide-react` (inline SVG, tree-shaken, stroke-based) — pending final sign-off against `Material Symbols Outlined` (`Q-10`).
- **Standard Sizes:**
  - `16px` (`w-4 h-4`): Inline button icons, breadcrumb separators, metadata tags, status indicators.
  - `20px` (`w-5 h-5`): Card header icon wells, social icon buttons, hamburger/close controls.
  - `24px` (`w-6 h-6`): Placeholder media frames, empty-state icons.
- **Stroke Weight:** Default Lucide `1.75` or `2` (`strokeWidth={1.75}` recommended for crisp dark-tech appearance `[REVIEW]`).
- **Accessibility:** Decorative icons get `aria-hidden="true"`. Icon-only controls require an explicit `aria-label`.
