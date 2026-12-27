# Technology Stack Specification

**Project:** Mahi's Portfolio  
**Document Path:** `docs/architecture/TECH_STACK.md`  
**Date:** 2026-12-27  
**Baseline:** `docs/requirements/SRS.md`, `docs/architecture/FRONTEND_ARCHITECTURE.md`  
**Constraint:** Frontend-only Next.js application. Zero backend, database, authentication, or custom API routes. No packages installed in this task.

---

## 1. Guiding Principles

1. **Minimum viable dependency surface:** Every runtime package must solve a confirmed requirement in `SRS.md`.
2. **Design-system fidelity first:** All 29 color tokens, typography, spacing, radii, and motion tokens from `docs/design/design-system.md` stay the source of truth.
3. **Static-first performance:** Prefer compile-time tooling (Next.js static generation, Tailwind CSS, `next/font/google`, tree-shaken SVGs) over runtime libraries.
4. **Zero backend leakage:** Do not introduce ORMs, API clients, form backend SDKs, auth libraries, or state-management frameworks.

---

## 2. Core Technology Stack

| Layer | Technology | Version Policy | Category | Purpose |
| --- | --- | --- | --- | --- |
| **Framework** | **Next.js** (App Router) | Latest stable (resolved at scaffold time) | Runtime / Build | Routing, static pre-rendering (`generateStaticParams`), Metadata API, `next/font/google`, error/404 boundaries. |
| **UI Library** | **React** | Matching Next.js stable peer version | Runtime | Component model, Server Components (default) + minimal Client Islands. |
| **Language** | **TypeScript** (`strict: true`) | Latest stable compatible with Next.js | Dev | Type safety across `src/data/*.ts`, component props, and validation helpers. |
| **Styling** | **Tailwind CSS** | Latest stable compatible with Next.js | Build / CSS | Compiled utility-first styling mapping all verified design-system tokens (replaces prototype Play CDN). |
| **Fonts** | **`next/font/google`** | Built into Next.js | Build | Self-hosted `Space Grotesk`, `Inter`, and `JetBrains Mono` (with `monospace` fallback). |
| **Icons** | **`lucide-react`** | Latest stable | Runtime | Crisp, uniform, tree-shaken inline SVG icons (replaces runtime `Material Symbols` icon font). |
| **UI Primitives** | **Selective `shadcn/ui` patterns** *(minimal)* | Copy-in only where needed | Optional Pattern | Borrow the `cn()` helper (`clsx` + `tailwind-merge`) and, if helpful for focus trapping, a single accessible `Sheet`/`Dialog` primitive (`radix-ui` / `@radix-ui/react-dialog`) for `MobileDrawer`. **No bulk component install.** |
| **Linting** | **ESLint** (`eslint-config-next`) | Matching Next.js stable | Dev | Enforces React, Next.js Core Web Vitals, TypeScript, and basic accessibility (`jsx-a11y`) rules. |

---

## 3. Detailed Evaluation of Preferred Technologies

### 3.1 Next.js (App Router)
- **Purpose:** Primary frontend framework handling the 8 routes, dynamic `/projects/[slug]` static generation, SEO metadata, and 404/error boundaries.
- **Reason:** Explicitly mandated by the stakeholder (`CON-001`). First-class static export/pre-rendering, built-in font optimization, and clean App Router conventions.
- **Alternatives Considered:** Astro (great for static sites, slightly smaller JS), Vite + React Router (SPA-first, weaker built-in SEO/SSG).
- **Trade-offs:** Slightly heavier tooling footprint than pure HTML/Astro, justified by stakeholder mandate and ecosystem familiarity.

### 3.2 React
- **Purpose:** Declarative UI composition and isolated client interactivity (mobile drawer, project filters, gallery switcher, contact form).
- **Reason:** Required peer library of Next.js; Server Components keep shipped client JS minimal.
- **Alternatives Considered:** Preact / Solid / Svelte (incompatible with Next.js requirement).
- **Trade-offs:** Moderate framework runtime overhead, minimized by keeping most components server-rendered/static.

### 3.3 TypeScript (`strict: true`)
- **Purpose:** Compile-time verification for typed static data (`src/data/*.ts`), route slugs, component props, and form validation.
- **Reason:** Prevents broken project slugs, missing required card fields, and drift between content and UI with zero runtime cost.
- **Alternatives Considered:** Plain JavaScript with JSDoc.
- **Trade-offs:** Minor upfront interface boilerplate; huge long-term maintainability win.

### 3.4 Tailwind CSS
- **Purpose:** Implements the dark-tech design system (`#090E17`, `#111C2C`, `#16B8C9`, `#3B82F6`, spacing, radii, typography, focus rings) cleanly in compiled CSS.
- **Reason:** All 11 HTML reference prototypes already use Tailwind utility classes and tokens, making migration direct and accurate while eliminating the prototype Play CDN.
- **Alternatives Considered:** CSS Modules, Vanilla CSS, Styled Components / Emotion.
- **Trade-offs:** Dense class lists in JSX (mitigated by clean reusable components like `Button`, `Card`, `Badge`).

### 3.5 `shadcn/ui` (Selective Use Only)
- **Purpose:** Accessible base pattern for complex interactive overlays—specifically the mobile navigation drawer (`MobileDrawer`)—plus the standard `cn()` utility convention.
- **Reason:** Copy-in ownership fits zero-bloat principles. Most portfolio components (`Card`, `Badge`, `Breadcrumb`, `SectionHeader`, `Button`) are simple static Tailwind components that match `docs/design/` directly and do not need Radix wrappers.
- **Alternatives Considered:** Installing full `shadcn/ui` component suite, Headless UI, custom hand-rolled drawer focus trap.
- **Trade-offs:** Hand-rolling a focus trap is easy to get slightly wrong for keyboard/screen-reader users; adopting a single `Dialog`/`Sheet` primitive avoids that accessibility risk without bloating the bundle.

### 3.6 Lucide Icons (`lucide-react`)
- **Purpose:** Navigation, capability, service, project diagram, contact, and status icons.
- **Reason:** Clean stroke geometry matching the dark infrastructure aesthetic, zero external font request, instant rendering (no FOIT/ligature flash like `Material Symbols Outlined`), full tree-shaking.
- **Alternatives Considered:** Google Fonts `Material Symbols Outlined` (matches prototype font directly, but loads a large remote font file with ligature-flash risk), Heroicons.
- **Trade-offs:** Minor visual glyph differences versus Material Symbols; worth it for performance, offline reliability, and TypeScript DX.

### 3.7 ESLint
- **Purpose:** Catch code bugs, Next.js anti-patterns, TypeScript issues, and basic `jsx-a11y` problems automatically.
- **Reason:** Built into Next.js scaffolding with near-zero setup overhead.
- **Alternatives Considered:** Biome (faster all-in-one tool, but deviates from the preferred standard Next.js ESLint setup).
- **Trade-offs:** Slightly slower than Rust-based linters, negligible for a small portfolio repo.

---

## 4. Evaluation of Additional Libraries (Necessary vs. Unnecessary)

| Need | Library Considered | Verdict | Justification |
| --- | --- | --- | --- |
| **Class merging** | `clsx` + `tailwind-merge` | **Include (tiny utility)** | Standard, tiny (`~3 kB`), prevents Tailwind class conflicts in reusable `Button`/`Card`/`Badge` components. |
| **Animation** | `framer-motion` / `motion` | **Defer / Do NOT add** | `SRS.md` (`NFR-005`) requires only simple `120ms`/`220ms`/`150ms` transitions on `transform`, `opacity`, `border-color`, and `background-color` plus `prefers-reduced-motion`. Pure CSS/Tailwind transitions cover 100% of requirements with `0 kB` extra JS. |
| **Forms** | `react-hook-form` | **Do NOT add** | The entire site has **1 form** with **5 simple fields**. Controlled React `useState` is simpler, easier to read, and adds zero dependencies. |
| **Schema Validation** | `zod` / `yup` | **Do NOT add** | Validating 5 fields (non-empty strings + email regex + enum select) takes ~25 lines of clear TypeScript in `src/lib/validation.ts`. No backend API exists to share schemas with. |
| **State Management** | `zustand` / Redux / Jotai | **Do NOT add** | Only 4 local client widgets exist (`MobileDrawer`, `ProjectFilterGrid`, `CaseStudyGallery`, `ContactForm`). Local `useState` is sufficient. |
| **Toast Notifications** | `sonner` | **Do NOT add** | Inline status banners already match `contact.html` and `ui-state-library.html`. |
| **Backend / Data / Auth** | Prisma, Supabase, NextAuth, Axios, TanStack Query | **Explicitly Excluded** | Violates `EXC-001`–`EXC-004` (frontend-only, no backend/DB/auth/API). |
| **Contact Delivery SDK** | EmailJS / Formspree SDK | **Defer (Pending `Q-03` / `DA-06`)** | Only evaluate if client selects a third-party form provider instead of `mailto:` or preview state. |
| **Formatting** | Prettier (`prettier` + `prettier-plugin-tailwindcss`) | **Optional Dev Tool** | Helpful for consistent formatting and class sorting, zero runtime impact. Can be added at scaffold time if desired. |
| **Testing** | Vitest / Playwright | **Defer until post-scaffold** | Manual + responsive browser verification and `tsc`/`eslint`/`next build` cover v1 cleanly; add Playwright only if automated regression testing is requested. |

---

## 5. Planned `package.json` Footprint Summary

**Runtime dependencies (minimal — 5–6 packages total):**
- `next`, `react`, `react-dom`
- `lucide-react`
- `clsx`, `tailwind-merge`
- *(Optional single primitive if used for accessible drawer)*: `@radix-ui/react-dialog`

**Dev dependencies:**
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `@tailwindcss/postcss` *(or `postcss` depending on Tailwind major version resolved at scaffold)*
- `eslint`, `eslint-config-next`

*(Exact versions will be locked by the package manager when scaffolding is approved.)*
