# Accessibility Checklist (WCAG 2.1 Level AA)

**Project:** Mahi's Portfolio  
**Document Path:** `docs/quality/ACCESSIBILITY_CHECKLIST.md`  
**Date:** 2026-12-27  
**Baseline:** `SRS.md` (`A11Y-001`–`A11Y-008`), `DESIGN_AUDIT.md`, `DESIGN_SYSTEM.md`  
**Usage:** Check off each item during `M6` QA (`T-026`) and before release (`T-028`).

---

## 1. Perceivable (Contrast, Text & Media)

- [ ] **P-01 (`A11Y-001`):** Primary text `#F8FAFC` on `#090E17` (`18.47:1`) and `#111C2C` (`16.37:1`) preserved across all pages.
- [ ] **P-02 (`A11Y-001`):** Secondary text `#94A3B8` on `#090E17` (`7.54:1`) and `#111C2C` (`6.68:1`) preserved; no dimmed unreadable copy introduced.
- [ ] **P-03 (`A11Y-001`):** Inline form error text on `#111C2C` cards passes AA (`>= 4.5:1`; `#EF4444` is `4.55:1`, lighter tint per `DA-08` preferred if approved).
- [ ] **P-04 (`A11Y-002`):** Default borders on empty `/contact` form inputs, select, and textarea are clearly visible against `#090E17`/`#111C2C` (upgraded from `1.32:1` `#1D293B` per `DA-08`).
- [ ] **P-05:** Color is never the sole indicator of meaning (e.g., active nav uses underline/background + `aria-current="page"`; errors show icon + text; online status pairs dot + text label).
- [ ] **P-06 (`SEO-005`):** Every meaningful `<img>` (portrait, future project screenshots) has concise, accurate `alt` text; purely decorative icons/graphics use `aria-hidden="true"` or `alt=""`.
- [ ] **P-07:** Text remains readable and layouts do not clip or overlap when browser zoom is set to `200%`.

---

## 2. Operable (Keyboard, Focus & Motion)

- [ ] **O-01 (`A11Y-003`):** Pressing `Tab` on initial page load reveals the `Skip to main content` link; pressing `Enter` moves focus to `<main id="main-content">`.
- [ ] **O-02 (`A11Y-004`):** Every interactive control (links, buttons, filters, gallery thumbnails, inputs, drawer trigger/close) displays a crisp `2px` `#16B8C9` focus ring (`focus-visible:ring-2`).
- [ ] **O-03:** Complete site is navigable using keyboard only (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) with logical focus order matching visual reading order.
- [ ] **O-04 (`A11Y-005`):** Mobile drawer (`MobileDrawer`):
  - [ ] Trigger button exposes `aria-expanded="true|false"` and `aria-controls`.
  - [ ] Focus moves into the drawer when opened and traps focus while open.
  - [ ] Pressing `Escape`, clicking backdrop, or selecting a link closes the drawer.
  - [ ] Focus returns cleanly to the menu trigger when closed via `Escape`/close button.
- [ ] **O-05:** No keyboard traps exist anywhere on the site (filters, gallery viewer, contact form, 404).
- [ ] **O-06 (`A11Y-006`):** With `prefers-reduced-motion: reduce` enabled in OS/DevTools, transitions and status-dot pulses are disabled or minimized.
- [ ] **O-07:** Mobile touch targets (nav buttons, menu icon, filter buttons, gallery thumbnails, submit button) are comfortably tappable (`>= 40px–44px`).

---

## 3. Understandable (Structure, Labels & Form Errors)

- [ ] **U-01 (`SEO-002`):** Every page has **exactly one `<h1>`** and logical `<h2>` → `<h3>` nesting without skipped levels.
- [ ] **U-02 (`A11Y-007`):** Every form input, select, and textarea on `/contact` has a visible, programmatically associated `<label htmlFor="...">`.
- [ ] **U-03 (`FR-013`):** Invalid fields on `/contact` set `aria-invalid="true"`, display descriptive inline text tied via `aria-describedby`, and appear alongside a top summary error banner (`role="alert"` or `aria-live="polite"`).
- [ ] **U-04:** Error/status messages explain clearly what happened and how to proceed (no raw technical jargon or false backend delivery claims).
- [ ] **U-05:** `<html>` element declares `lang="en"`.
- [ ] **U-06:** Link labels are meaningful (`Explore My Projects`, `View Details` for specific project, `Read More About Me` — not vague `Click Here`).

---

## 4. Robust (Semantics & ARIA)

- [ ] **R-01 (`A11Y-007`):** Pages use proper semantic landmarks: `<header>`, `<nav aria-label="Primary navigation">`, `<nav aria-label="Breadcrumb">`, `<main id="main-content">`, `<footer>`.
- [ ] **R-02 (`FR-003`):** Active navigation item carries `aria-current="page"`.
- [ ] **R-03 (`A11Y-008`):** Every icon-only button or link (mobile menu, close drawer, GitHub/LinkedIn/email icons) has a clear `aria-label`.
- [ ] **R-04:** Project filter buttons reflect selection state (`aria-pressed="true|false"`), and live count updates are politely announced (`aria-live="polite"`) or clearly readable.
- [ ] **R-05:** Gallery thumbnail controls reflect active selection (`aria-pressed="true|false"` or `aria-current`).
- [ ] **R-06:** No nested interactive elements (e.g., no `<button>` inside `<a>` or `<a>` inside `<button>`).
- [ ] **R-07:** Automated Lighthouse Accessibility audit scores `>= 95` with zero critical/serious errors on `/`, `/projects`, `/projects/[slug]`, and `/contact`.
