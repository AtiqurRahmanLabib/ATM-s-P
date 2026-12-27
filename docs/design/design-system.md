---
name: "Atikur Rahman — Infrastructure Portfolio Design System"
description: "Dark-tech infrastructure design system for Atikur Rahman's IT Support & Junior System Engineer portfolio, featuring deep navy surfaces, electric cyan accents, and Space Grotesk / Inter / JetBrains Mono typography."
---

## Overview

This design system defines the visual language and reusable component architecture for **Atikur Rahman's IT Support & Junior System Engineer portfolio**. It is built around a **Dark Infrastructure Technology** aesthetic: calm, high-contrast, precision-engineered, and free of decorative clutter.

- **Brand Personality:** Reliable, methodical, systems-oriented, and approachable. Every surface reads like a well-architected operations console or technical specification rather than a flashy developer template.
- **Target Audience:** IT hiring managers, infrastructure leads, MSPs, and engineering teams evaluating Linux administration, networking, virtualization, and enterprise technical support capabilities.
- **Design Style:** **Corporate / Modern Dark Infrastructure** combining tonal navy layering, crisp 1px structural borders, restrained electric cyan highlights, and monospace technical metadata. Explicitly avoids neon gaming aesthetics, excessive gradients, fake terminal screenshots, and unnecessary glassmorphism.

## Colors

The palette anchors on a deep navy canvas (`#090E17`) and elevated card surface (`#111C2C`) separated by 1px slate borders (`#1D293B`). Electric cyan (`#16B8C9`) serves as the primary interactive accent, supported by secondary blue (`#3B82F6`) for informational and structural accents. Because this is a dark-first infrastructure system, all color tokens are mode-invariant at the top level.

- **Background & Surfaces:** Deep Navy (`#090E17`) forms the base canvas; Elevated Card (`#111C2C`) lifts cards, drawers, and navigation bars; Surface High (`#17253A`) marks hover states and nested containers.
- **Borders:** Border Slate (`#1D293B`) provides 1px structural framing without heavy shadows.
- **Accents:** Electric Cyan (`#16B8C9`) drives primary CTAs, active navigation indicators, and focus rings; Accent Blue (`#3B82F6`) supports secondary technical badges and diagram links.
- **Typography Contrast:** Primary Text (`#F8FAFC`) and Secondary Text (`#94A3B8`) ensure WCAG AA readability against both `#090E17` and `#111C2C`.

```yaml
colors:
  deep-navy: "#090E17"
  elevated-card: "#111C2C"
  border-slate: "#1D293B"
  electric-cyan: "#16B8C9"
  accent-blue: "#3B82F6"
  text-primary: "#F8FAFC"
  text-secondary: "#94A3B8"
  primary: "#16B8C9"
  on-primary: "#090E17"
  primary-container: "#00363C"
  on-primary-container: "#92F1FF"
  secondary: "#3B82F6"
  on-secondary: "#090E17"
  secondary-container: "#002E6A"
  on-secondary-container: "#D8E2FF"
  surface: "#090E17"
  on-surface: "#F8FAFC"
  surface-container: "#111C2C"
  surface-container-high: "#17253A"
  surface-variant: "#111C2C"
  on-surface-variant: "#94A3B8"
  outline: "#1D293B"
  outline-variant: "#263142"
  success: "#10B981"
  on-success: "#002113"
  warning: "#F59E0B"
  on-warning: "#2A1700"
  error: "#EF4444"
  on-error: "#410004"
```

## Typography

A three-family typographic system pairs geometric authority with technical precision:

- **Headings (`Space Grotesk`):** Tightly tracked geometric sans-serif for hero statements, section titles, and card headings.
- **Body (`Inter`):** Clean, neutral sans-serif with open counters for descriptions, timelines, and navigation. (Substituted from Geist/Inter option to guarantee reliable Google Fonts delivery.)
- **Technical Labels (`JetBrains Mono`):** Monospace family reserved for section eyebrow labels, technology badges, status readouts, terminal-style decorative metadata, and IP/protocol identifiers.

Every display and headline level above `32px` includes a dedicated `-mobile` counterpart for responsive scaling across viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.96px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.64px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.54px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.42px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.24px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

The layout uses a **centered maximum-width container (`max-w-7xl` / `1280px`)** with responsive grid columns and a strict **8px spacing scale** (plus a `4px` micro-step for tight icon-to-label alignment):

- **Desktop (`>= 1024px`):** 12-column grid with `24px` (`gutter-lg`) column gaps and `32px` horizontal page padding.
- **Tablet (`640px – 1023px`):** 8-column grid with `24px` gutters and `24px` horizontal page padding.
- **Mobile (`< 640px`):** 4-column grid with `16px` (`gutter-md`) gutters and `16px` horizontal page padding.
- **Vertical Rhythm:** Sections are separated by `64px` (`section-md`) to `96px` (`section-lg`), while internal card padding stays consistent at `24px` (`gutter-lg`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is achieved through **tonal surface stepping and crisp 1px borders** rather than drop shadows or heavy blur:

- **Base Canvas (`#090E17`):** Lowest layer for the document body and recessed terminal/diagram wells.
- **Elevated Surface (`#111C2C`):** Standard card, drawer, navbar, and footer surface, always framed by a `1px solid #1D293B` border.
- **Interactive Hover & Focus:** Cards and interactive containers transition their border to `#16B8C9` (at subtle opacity or 1px solid) and step background to `#17253A` on hover. Keyboard focus uses a crisp `2px` `#16B8C9` ring with `2px` `#090E17` offset so every interactive element is unmistakable when tabbing.

## Shapes

Corner radii are disciplined and structural, using `12px–16px` for cards and `8px` for controls:

- **Badges & Technical Chips:** `4px` (`sm`) or `9999px` (`full`) for status pills.
- **Buttons, Inputs & Icon Controls:** `8px` (`DEFAULT`).
- **Standard Cards (Skills, Services, Contact, Experience, Education, Certifications):** `12px` (`md`).
- **Feature Containers (Project Cards, Infrastructure Diagrams, Terminal Panels):** `16px` (`lg`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, deterministic, and understated—matching the feel of a responsive systems console:

- **Interactive Feedback:** Button hovers, border highlights, and link transitions complete in `120ms` (`ease-out`).
- **Drawers & Panels:** Mobile navigation drawers and expandable details decelerate over `220ms`.
- **Restraint:** No continuous looping animations (except subtle pulse indicators on live status dots when `prefers-reduced-motion` is not set). Only `transform`, `opacity`, `border-color`, and `background-color` are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Factual, concise, and engineering-led. State measurable system outcomes (uptime, latency, ticket resolution, automation) rather than buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, and body copy; uppercase `JetBrains Mono` (`tracking-wider`) for section eyebrow labels (e.g., `01 // INFRASTRUCTURE_SKILLS`) and status tags.
- **Action Labels:** Specific verb-noun phrases (`Download CV`, `View Architecture`, `Send Message`, `Inspect Topology`) rather than generic `Submit` or `Click Here`.
- **Empty, Loading & Error States:** Every asynchronous or filterable view provides a clear monospace status indicator, plain-language explanation, and a concrete recovery action (e.g., `Reset filters` or `Retry connection`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Breadcrumb** → `@components/breadcrumb.html` — `breadcrumb-standard`, `breadcrumb-with-icon`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Footer** → `@components/footer.html` — `footer-default`
- **Infrastructure** → `@components/infrastructure.html` — `infrastructure-default`
- **Loading** → `@components/loading.html` — `loading-linear`, `loading-linear-2`, `loading-circular`, `loading-circular-2`, `loading-meter`
- **Navigation** → `@components/navigation.html` — `navigation-default`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
