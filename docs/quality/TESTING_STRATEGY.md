# Testing Strategy

**Project:** Mahi's Portfolio  
**Document Path:** `docs/quality/TESTING_STRATEGY.md`  
**Date:** 2026-12-27  
**Baseline:** `SRS.md`, `FRONTEND_ARCHITECTURE.md`, `TECH_STACK.md`, `TASK_BREAKDOWN.md`  
**Scope:** Lean QA strategy for a **frontend-only, static-first Next.js application**. Zero backend, database, API, or auth testing. No unnecessary testing dependencies added for v1.

---

## 1. Testing Pyramid & Tooling Philosophy

For a small, static 8-page portfolio with only 4 client-side interactive islands (`MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`), heavy testing suites (Jest/Enzyme/Cypress/Chromatic) add maintenance cost without proportional value.

| Layer | Approach (v1) | Tools Needed |
| --- | --- | --- |
| **Static Verification** | TypeScript strict check + ESLint + production build | Built-in (`tsc`, `eslint`, `next build`) |
| **Logic / Component Checks** | Targeted manual/unit checks for `validation.ts` and the 4 interactive islands | Browser DevTools (optional Vitest only if requested later) |
| **Functional & E2E Flow** | Structured manual test script against production build (`next start` or static host) | Desktop + Mobile Browser |
| **Visual & Responsive** | Side-by-side comparison vs. `docs/design/*.png` + 6-viewport sweep | Browser DevTools Responsive Mode |
| **A11y / SEO / Perf** | Keyboard walkthrough + Chrome Lighthouse audit | Built into Chrome DevTools |

---

## 2. TypeScript & Lint Checks (`NFR-009`)

Run on every milestone and before release:
1. `npx tsc --noEmit` — **Expected:** Exit code `0`, zero errors, zero implicit `any`.
2. `npm run lint` — **Expected:** Exit code `0`, zero ESLint errors (Next.js core-web-vitals, TS, `jsx-a11y`).

---

## 3. Component & Pure Logic Testing (Targeted)

Focus only where bugs can actually happen (do not test static presentational markup unnecessarily):

| Target | Test Scenario | Expected Result |
| --- | --- | --- |
| **`src/lib/validation.ts` / `ContactForm`** | Submit with all fields empty | Blocks submit; returns errors for all 5 required fields; `aria-invalid="true"` + `aria-describedby` linked. |
| **`ContactForm`** | Invalid email (`abc@`, `name`, `a@b`) | Email error displayed; valid fields remain intact. |
| **`ContactForm`** | Valid values across all 5 fields | Executes **only** approved frontend-only behavior (`DA-06`); zero fake backend delivery claims. |
| **`ProjectFilterGrid`** | Click each of 5 category filters | Only matching projects display; `SHOWING X OF 4 LABS` updates accurately. |
| **`ProjectFilterGrid`** | Trigger zero-match filter state *(or simulate empty list)* | Displays `0 MATCHES_FOUND` empty state; `Reset filters` restores all 4 labs. |
| **`CaseStudyGallery`** | Click/activate each of 3 thumbnails with mouse and keyboard | Active slide title, caption, image/placeholder, and active border/`aria-pressed` update immediately. |
| **`MediaFrame`** | Render with `src={null}` vs. valid image path | `src={null}` renders clean labeled placeholder (no broken `<img>`); valid `src` renders image with proper `alt` and `aspect-*`. |
| **`MobileDrawer`** | Open via trigger, press `Escape`, click backdrop, click nav link | Drawer opens cleanly, locks scroll, traps focus, closes reliably on all 3 triggers, and returns focus appropriately. |

---

## 4. Page & Navigation Testing (`PG-001`–`PG-009`, `FR-001`–`FR-010`)

| Test ID | Scenario | Expected Result |
| --- | --- | --- |
| **NAV-01** | Visit `/`, `/about`, `/skills`, `/experience`, `/projects`, `/services`, `/contact` | Every page returns HTTP `200`, renders canonical Header & Footer, active link has `aria-current="page"`. |
| **NAV-02** | Visit all 4 `/projects/[slug]` routes | Distinct project content renders (title, background, stack, responsibilities, workflow, features, 3 gallery slides, learnings). |
| **NAV-03** | Click Previous / Next / `Back to Projects` on case studies | Routes cleanly between all 4 projects and back to `/projects`. |
| **NAV-04** | Visit `/projects/invalid-slug-test` | Renders `Case Study Not Found` (404) view with working `Back to Projects` button. |
| **NAV-05** | Visit `/does-not-exist` | Renders branded global 404 with working links to `/` and `/projects`. |
| **NAV-06** | Click every CTA (`Explore My Projects`, `Contact Me`, `Read More About Me`, `View Experience`, `View Details →`) | Every CTA navigates to the intended real route; **zero dead `#` placeholder links**. |
| **NAV-07** | Hard-refresh `/projects/<slug>` and `/about` on production build | Page loads cleanly with full CSS and data (no SPA 404 error on static host). |
| **NAV-08** | Inspect `About` & `Skills` credentials copy | CSL Academy courses clearly labeled as online training courses (not official vendor certifications); ongoing study separate. |
| **NAV-09** | Verify `Download CV` button when `cvPath === null` | Button is hidden or disabled (never downloads a broken/missing file). |

---

## 5. Responsive Testing (`RSP-001`–`RSP-005`)

Verify **every route** across 6 viewports in DevTools:
- **Mobile:** `360×800`, `390×844`
- **Tablet:** `768×1024`
- **Laptop / Desktop:** `1024×768`, `1280×800`, `1440×900`

**Expected Results on ALL viewports:**
- Zero horizontal scrollbar (`document.documentElement.scrollWidth <= window.innerWidth`).
- Header switches cleanly between inline desktop nav (`>= 1024px`) and compact bar + drawer (`< 1024px`).
- Case study secondary switcher bar never overlaps the sticky `h-16` header or causes horizontal overflow.
- Cards, tags, forms, and typography reflow smoothly with readable contrast and `>= 40px` tap targets on mobile.
- All pages use `min-h-screen` (no fixed `min-h-[1024px]` artifacts).

---

## 6. Browser Compatibility (`NFR-007`)

Spot-check all core flows (navigation, mobile drawer, filters, gallery, contact validation) on current evergreen releases of:
- **Google Chrome** (desktop + mobile emulation)
- **Microsoft Edge**
- **Mozilla Firefox**
- **Safari** *(recommended if macOS/iOS device is available before launch)*

**Expected:** Identical dark-tech styling, fonts, borders, focus rings, and zero console errors.

---

## 7. Accessibility Testing (`A11Y-001`–`A11Y-008`)

Execute every item in [ACCESSIBILITY_CHECKLIST.md](../quality/ACCESSIBILITY_CHECKLIST.md):
- Full keyboard-only walkthrough (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).
- Chrome DevTools Lighthouse Accessibility check on `/`, `/projects`, `/projects/[slug]`, and `/contact` (target: `>= 95`, zero critical issues).
- Emulate `prefers-reduced-motion: reduce` in DevTools Rendering panel and confirm animations/transitions are suppressed.

---

## 8. SEO Validation (`SEO-001`–`SEO-005`)

Inspect rendered HTML `<head>` and headings across all 8 routes + 4 case studies:
- Unique, non-empty `<title>` and `<meta name="description">` per route.
- Exactly **one `<h1>`** per page and logical `<h2>`–`<h3>` nesting.
- Clean lowercase URLs (no hash routing).
- Once domain is supplied (`DEP-009`): verify `robots.txt`, `sitemap.xml`, `og:title`, `og:description`, `og:image`, and canonical URLs.

---

## 9. Performance Testing (`NFR-004`)

Run Chrome Lighthouse (Mobile + Desktop) against the **production build** (not `next dev`):
- Confirm **zero Tailwind Play CDN** requests and **zero Google Fonts runtime stylesheet** requests (fonts served locally via `next/font/google`).
- Confirm **zero unexpected large JS bundles** (only 4 small `'use client'` islands).
- Confirm **CLS ≈ 0** across placeholder frames and future images (fixed `aspect-*` / dimensions).
- Target Lighthouse scores on production build: Performance `>= 90` (desktop `>= 95`), Accessibility `>= 95`, Best Practices `>= 95`, SEO `>= 95` (when domain metadata is configured).

---

## 10. Visual Regression Strategy (Lightweight v1)

No paid SaaS or heavy snapshot framework required:
1. Capture full-page desktop screenshots (`1280px`) of all 8 routes once built.
2. Compare side-by-side against `docs/design/{home,about,skills,experience,projects,project-case-study,services,contact}.png`.
3. Confirm deliberate approved deviations only (canonical Footer per `DA-01`, eyebrow numbering per `DA-03`, stronger input borders per `DA-08`, real routes/copy, Lucide icons per `Q-10`).
4. Capture mobile (`390px`) and tablet (`768px`) screenshots for final visual sign-off (since `docs/design/` lacks mobile/tablet PNGs).

---

## 11. Production Build Verification & Release Criteria

Before declaring the site ready for deployment (`T-028` / `T-029`):
1. `npx tsc --noEmit` → **0 errors**.
2. `npm run lint` → **0 errors**.
3. `npm run build` (plus static export verification if `output: 'export'` enabled) → **0 errors**, all 8 routes + 4 case study slugs generated cleanly.
4. Confirm **zero** `src/app/api/` routes, database packages, or backend secrets exist (`EXC-001`–`EXC-004`).
5. Confirm **zero** runtime `console.error` / hydration mismatch warnings in DevTools.
6. Confirm all **`AC-001`–`AC-009`** in `docs/requirements/SRS.md` pass.
7. Run post-deploy smoke test on the live URL (HTTPS, hard refresh on sub-routes, 404 page, mobile drawer, contact flow).
