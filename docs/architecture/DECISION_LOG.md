# Architecture Decision Log (ADR)

**Project:** Mahi's Portfolio  
**Document Path:** `docs/architecture/DECISION_LOG.md`  
**Date:** 2026-12-27  
**Format:** Lightweight ADR entries recording every major technical decision, alternatives considered, and trade-offs.

---

### ADR-001: Next.js App Router (Frontend-Only, Static-First)
- **Status:** Accepted (stakeholder-confirmed)
- **Context:** Portfolio site with 8 routes, 4 detailed project case studies, zero backend, zero database, zero auth, and zero custom API routes.
- **Selected Technology:** Next.js (latest stable, App Router) with React.
- **Purpose:** Routing, static pre-rendering (`generateStaticParams`), Metadata API, error/404 boundaries.
- **Reason:** Explicitly required by stakeholder (`CON-001`); delivers clean static HTML, strong SEO defaults, and excellent DX.
- **Alternatives Considered:** Astro, Vite + React SPA, pure static HTML/CSS.
- **Trade-offs:** Slightly larger toolchain than pure HTML/Astro, offset by component reuse, TypeScript safety, and stakeholder familiarity.

---

### ADR-002: Strict TypeScript for Static Content & UI
- **Status:** Accepted
- **Context:** All data lives locally in code and powers shared components across 8 pages.
- **Selected Technology:** TypeScript with `strict: true`.
- **Purpose:** Catch missing fields, invalid project slugs, and prop mismatches at compile time.
- **Reason:** Zero runtime cost, strong editor autocomplete, safe content updates when real data arrives.
- **Alternatives Considered:** Plain JavaScript with JSDoc.
- **Trade-offs:** Minor upfront interface definition cost; prevents silent runtime/UI bugs.

---

### ADR-003: Compiled Tailwind CSS (Replacing Play CDN)
- **Status:** Accepted
- **Context:** All 11 design prototypes use Tailwind CSS via the runtime Play CDN (`cdn.tailwindcss.com`), which is unsuitable for production.
- **Selected Technology:** Compiled Tailwind CSS using the 29 verified design tokens, radii, spacing, typography, and motion tokens from `docs/design/design-system.md`.
- **Purpose:** Styling, responsive layout, focus rings, dark-tech design-system consistency.
- **Reason:** Direct parity with existing prototype classes, tiny purged CSS output, zero runtime JS compiler overhead.
- **Alternatives Considered:** CSS Modules, Vanilla CSS, Styled Components / Emotion.
- **Trade-offs:** Verbose utility strings in JSX, mitigated by reusable UI components (`Button`, `Card`, `Badge`).

---

### ADR-004: Self-Hosted Fonts via `next/font/google`
- **Status:** Accepted
- **Context:** Prototypes load 3 Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) externally and contain a `sans-serif` fallback bug for `JetBrains Mono`.
- **Selected Technology:** `next/font/google` with CSS variables mapped to Tailwind font families (`JetBrains Mono` fallback explicitly set to `monospace`).
- **Purpose:** Zero-FOUT, self-hosted typography with minimal layout shift.
- **Reason:** Built into Next.js, removes external font requests at runtime, fixes prototype fallback bug cleanly.
- **Alternatives Considered:** Runtime `<link>` to Google Fonts CDN, manual `.woff2` files in `public/`.
- **Trade-offs:** Requires internet during build step (or local font files if offline builds are ever required).

---

### ADR-005: `lucide-react` Instead of `Material Symbols Outlined`
- **Status:** Proposed (confirm per `Q-10`)
- **Context:** Prototypes use Google Fonts `Material Symbols Outlined` (large external icon font, ligature-flash risk).
- **Selected Technology:** `lucide-react` (tree-shaken inline SVG icons).
- **Purpose:** Crisp, consistent iconography across header, cards, services, projects, and contact views.
- **Reason:** Zero external font request, instant rendering, offline-safe, clean stroke weight matching the dark infrastructure aesthetic.
- **Alternatives Considered:** Keeping `Material Symbols Outlined`, Heroicons.
- **Trade-offs:** Minor glyph shape differences compared to Material Symbols prototypes; superior performance and reliability.

---

### ADR-006: Selective `shadcn/ui` Approach (No Bulk Component Install)
- **Status:** Accepted
- **Context:** Most portfolio UI elements are simple static cards, badges, buttons, and typography—only `MobileDrawer` benefits strongly from battle-tested overlay/focus-trap accessibility.
- **Selected Technology:** Adopt the `cn()` helper (`clsx` + `tailwind-merge`) and optionally a single accessible dialog/sheet primitive (`@radix-ui/react-dialog`) for `MobileDrawer`. Build static components (`Card`, `Badge`, `Button`, `Breadcrumb`, `SectionHeader`) directly with Tailwind tokens.
- **Purpose:** High accessibility where needed without unnecessary dependency bloat.
- **Reason:** Prevents importing 20+ unused components while guaranteeing proper Escape, backdrop, and focus-trap behavior on mobile.
- **Alternatives Considered:** Full `shadcn/ui` preset install, Headless UI, custom hand-written focus trap.
- **Trade-offs:** Slightly more manual markup for simple primitives (trivial for a small site) in exchange for lean, exact design fidelity.

---

### ADR-007: CSS Transitions Only (No Motion Library)
- **Status:** Accepted
- **Context:** `design-system.md` specifies restrained transitions (`120ms` interactive, `220ms` drawer enter, `150ms` exit) and explicitly discourages decorative looping animations.
- **Selected Technology:** Pure CSS / Tailwind transitions with `prefers-reduced-motion` (`motion-reduce:`) support.
- **Purpose:** Smooth, deterministic micro-interactions at zero JS bundle cost.
- **Reason:** Satisfies `NFR-005` completely without adding a heavy runtime animation library.
- **Alternatives Considered:** Framer Motion / `motion`, GSAP.
- **Trade-offs:** Not suited for complex scroll-linked choreography—which this project intentionally does not use.

---

### ADR-008: Local `useState` + Pure TS Validation for Contact Form
- **Status:** Accepted
- **Context:** The application has only 1 form (5 fields: name, email, subject, inquiry type, message) and **no backend API**.
- **Selected Technology:** Controlled React `useState` + pure helper `src/lib/validation.ts`.
- **Purpose:** Accessible inline validation (`aria-invalid`, `aria-describedby`) and approved frontend-only submission flow (`DEP-006`).
- **Reason:** Avoids unnecessary form/schema libraries (`react-hook-form`, `zod`) for 5 fields.
- **Alternatives Considered:** `react-hook-form` + `zod`.
- **Trade-offs:** Less ergonomic if the site ever grows to many complex multi-step forms (easy to introduce later if needed).

---

### ADR-009: Typed Local Data Modules (`src/data/*.ts`)
- **Status:** Accepted
- **Context:** No database or CMS is permitted (`EXC-002`, `EXC-005`). Content currently includes placeholders awaiting client data.
- **Selected Technology:** Plain TypeScript modules under `src/data/` typed by `src/types/portfolio.ts`.
- **Purpose:** Single source of truth separating content from layout components.
- **Reason:** Zero runtime cost, compile-time validation, effortless updates when real contact details, portrait, screenshots, or CV PDF arrive.
- **Alternatives Considered:** Markdown/MDX files, JSON files without types, headless CMS (excluded).
- **Trade-offs:** Requires code commit to edit content, which matches the confirmed static frontend-only scope.

---

### ADR-010: ESLint (`eslint-config-next`) for Static Checks
- **Status:** Accepted
- **Context:** Maintain code quality, React/Next.js correctness, and baseline accessibility checks without over-engineering tooling.
- **Selected Technology:** ESLint with `eslint-config-next` (core-web-vitals + TypeScript).
- **Purpose:** Automated linting during development and pre-build checks (`NFR-009`).
- **Reason:** Zero-friction standard Next.js integration.
- **Alternatives Considered:** Biome, custom multi-plugin ESLint setup.
- **Trade-offs:** Slightly slower than Rust linters; negligible at this repository size.

---

### ADR-011: Static Hosting Compatibility (`output: 'export'`-Ready)
- **Status:** Proposed (final flag depends on `DEP-009`)
- **Context:** Target hosting platform and domain are not yet confirmed.
- **Selected Technology:** Avoid server-only runtime APIs (`cookies()`, `headers()`, `app/api/*`, dynamic SSR routes) so the app works either with `output: 'export'` (any static host) or standard Vercel static pre-rendering.
- **Purpose:** Keep deployment options completely open without lock-in.
- **Reason:** Frontend-only Next.js requires zero runtime server features.
- **Alternatives Considered:** SSR-dependent dynamic routes (unnecessary overhead).
- **Trade-offs:** Static export uses `images: { unoptimized: true }` if enabled, requiring pre-compressed images in `public/`.
