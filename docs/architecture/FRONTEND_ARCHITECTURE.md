# Frontend Architecture Specification

**Project:** Mahi's Portfolio  
**Document Path:** `docs/architecture/FRONTEND_ARCHITECTURE.md`  
**Date:** 2026-12-27  
**Baseline:** `docs/requirements/SRS.md` (`SRS-MAHI-PORTFOLIO-001`)  
**Stack:** Next.js (App Router) · TypeScript (`strict`) · Tailwind CSS · Static Local Data  

---

## 1. Application Architecture

### 1.1 High-Level Design
This application is a **static-first, frontend-only Next.js App Router** site with **zero backend server, zero database, zero authentication, and zero custom API routes (`app/api/*`)**.

All portfolio content lives in **typed TypeScript modules** under `src/data/`. Pages default to **React Server Components (RSC)** pre-rendered at build time into static HTML, with tiny, isolated `'use client'` islands only where real browser interactivity is required (4 interactive features total).

```mermaid
flowchart TD
    Data["src/data/ (Typed Static Content)"] --> Routes["src/app/ (App Router Server Pages)"]
    Routes --> Shared["src/components/ (Shared UI + Layout)"]
    Routes --> Islands["Client Islands ('use client')"]
    Islands --> Drawer["MobileDrawer"]
    Islands --> Filter["ProjectFilterGrid"]
    Islands --> Gallery["CaseStudyGallery"]
    Islands --> Form["ContactForm"]
    Tokens["globals.css + Design Tokens"] --> Shared
    Tokens --> Islands
    Assets["public/ (Future Portrait, Screenshots, CV PDF)"] --> Routes
```

### 1.2 Key Architectural Decisions (Simplest Maintainable Choice)
| Decision | Choice | Why |
| --- | --- | --- |
| **Rendering Mode** | Static generation (`generateStaticParams` + build-time pre-rendering; `output: 'export'`-ready) | Zero runtime server cost, instant loads, works on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages). |
| **State Management** | Local React `useState` only | Only 4 small client widgets exist. Adding Redux, Zustand, or Context would add complexity with zero benefit. |
| **Data Layer** | Plain typed TS objects (`src/data/*.ts`) | Full compile-time type checking, instant refactoring, single source of truth, zero CMS/database overhead. |
| **Validation** | Simple typed validation helper (`src/lib/validation.ts`) | Only 1 form (5 fields). No need for heavy form/schema libraries unless requirements grow. |
| **Icons** | Bundled inline SVG icons (`lucide-react`) *recommended* (or `Material Symbols Outlined` per `Q-10`) | `lucide-react` eliminates external icon-font latency/FOIT, works offline, and tree-shakes cleanly. |
| **Animation** | Pure CSS transitions + Tailwind `motion-reduce:` | Only `120ms`/`220ms`/`150ms` transitions are required (`NFR-005`). No heavy animation runtime (e.g., Framer Motion) needed. |

---

## 2. Routing Strategy

Clean, lowercase App Router paths replace all prototype hash anchors (`#about`, `#projects`, etc.):

| Route | File | Rendering | SRS Ref |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Static | `PG-001` |
| `/about` | `src/app/about/page.tsx` | Static | `PG-002` |
| `/skills` | `src/app/skills/page.tsx` | Static | `PG-003` |
| `/experience` | `src/app/experience/page.tsx` | Static | `PG-004` |
| `/projects` | `src/app/projects/page.tsx` | Static (with client filter island) | `PG-005` |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Static via `generateStaticParams` (4 slugs) | `PG-006` |
| `/services` | `src/app/services/page.tsx` | Static | `PG-007` |
| `/contact` | `src/app/contact/page.tsx` | Static (with client form island) | `PG-008` |
| `*` (unknown route) | `src/app/not-found.tsx` | Static 404 | `PG-009` |
| `/projects/<invalid>` | `src/app/projects/[slug]/not-found.tsx` | Static Case Study 404 | `FR-010` |

**Navigation Rules:**
- All internal navigation uses `next/link` (`<Link>`).
- Unknown slugs inside `/projects/[slug]` invoke `notFound()`, rendering the tailored `Case Study Not Found` view (`FR-010`) with a `Back to Projects` link.
- Set `dynamicParams = false` on `/projects/[slug]` so static export knows the exact closed set of 4 routes.

---

## 3. Server and Client Component Strategy

**Default Rule:** Every component is a **Server Component** unless it needs `useState`, `useEffect`, DOM refs, `usePathname`, or browser event handlers.

| Component | Type | Reason |
| --- | --- | --- |
| `RootLayout`, all `page.tsx` files | **Server** | Metadata, static HTML, zero unnecessary client JS. |
| `Footer`, `Breadcrumb`, `SectionHeader`, `Card`, `Badge`, `Button`, `TopologyMonitor`, `ProjectDiagram`, `StateViews` | **Server** | Pure presentational markup driven by static props. |
| `Header` (nav wrapper) | **Server** | Renders brand, layout frame, and delegates active-link/drawer state to thin client helpers. |
| `NavLinks` (or `MobileDrawer`) | **Client** | Uses `usePathname()` for `aria-current="page"` and `useState` for drawer open/close, Escape key, backdrop click, and focus return. |
| `ProjectFilterGrid` (`/projects`) | **Client** | Tracks active category filter (`All Projects`, `Linux & Servers`, `Networking`, `Virtualization`, `IT Infrastructure`) and renders empty state + `Reset filters`. |
| `CaseStudyGallery` (`/projects/[slug]`) | **Client** | Tracks active slide index across 3 labeled gallery items per project. |
| `ContactForm` (`/contact`) | **Client** | Handles controlled input state, client-side validation (`aria-invalid`, `aria-describedby`), and approved frontend-only submission behavior (`FR-014`). |

---

## 4. Data and Content Management

All content is decoupled from UI in typed TypeScript modules under `src/data/`, backed by shared interfaces in `src/types/portfolio.ts`:

| File | Responsibility |
| --- | --- |
| `src/types/portfolio.ts` | Shared TypeScript interfaces (`SiteProfile`, `Project`, `ProjectCategory`, `GallerySlide`, `SkillCategory`, `ExperienceItem`, `ServiceItem`, `EducationItem`, `TrainingCourse`, `LearningTrack`). |
| `src/data/site.ts` | Global identity (name, monogram, title, location, copyright, availability, contact details — nullable/optional until supplied), navigation items, social links, CV file path (`null` until PDF exists). |
| `src/data/about.ts` | Bio paragraphs, 6 focus areas, education timeline, CSL Academy completed training courses (with explicit non-certification disclaimer), 4 currently-learning tracks. |
| `src/data/skills.ts` | 8 core skill categories, 4 ongoing study tracks, 6 professional skills. |
| `src/data/experience.ts` | Shohoz.com IT Support Intern entry (`Oct–Dec 2026`), 6 responsibilities, 4 practical work areas, next focus areas. |
| `src/data/projects.ts` | 4 lab projects with `slug`, `codeLabel` (`LAB_01 // WEB_STACK`), `categories`, `summary`, `tags`, `purpose`, `objectives`, `technologies`, `responsibilities`, `workflow`, `features`, `gallery` (3 slides each), `learnings`. |
| `src/data/services.ts` | 7 Home teaser items, 10 full technical services, 4 preferred areas, 4-step working process. |

**Why this matters:** When the client later supplies real email, GitHub/LinkedIn URLs, portrait photo, CV PDF, or screenshots (`DEP-001`–`DEP-009`), only `src/data/*.ts` and `public/` need updates — **no layout refactors required**.

---

## 5. Component Organization

Components are grouped into 3 simple layers:

1. **`src/components/layout/`** — App-wide shell:
   - `Header.tsx`, `MobileDrawer.tsx`, `Footer.tsx`, `Breadcrumb.tsx`, `SkipLink.tsx`, `Container.tsx`
2. **`src/components/ui/`** — Reusable design-system primitives:
   - `Button.tsx` (supports `primary`, `outline`, `ghost`, link or button polymorphism)
   - `Card.tsx` (standard elevated surface, interactive hover border)
   - `Badge.tsx` (mono technical chip, status pill, numeric badge)
   - `SectionHeader.tsx` (consistent eyebrow + heading + description pattern — resolves `DA-03` in one place)
   - `EmptyState.tsx` (reusable for `0 MATCHES_FOUND`, `Case Study Not Found`, global 404)
   - `MediaFrame.tsx` (renders real image when `src` exists, or honest labeled placeholder frame when pending)
3. **`src/components/sections/`** (or feature folders) — Page-specific composed views:
   - `home/TopologyMonitor.tsx`
   - `projects/ProjectCard.tsx`, `projects/ProjectFilterGrid.tsx`, `projects/ProjectDiagram.tsx`, `projects/CaseStudyGallery.tsx`
   - `contact/ContactForm.tsx`

---

## 6. Asset Management

- **`public/images/profile/`** — Future portrait photo (nullable in `src/data/site.ts`; until provided, `MediaFrame` shows clean portrait placeholder or approved monogram frame).
- **`public/images/projects/<slug>/`** — Future real screenshots for cards and the 3 gallery slides per project (when `imageSrc` is omitted, components gracefully render labeled placeholder frames / approved inline SVG topology diagrams).
- **`public/cv/`** — Future CV PDF (referenced by `site.cvPath`; `Download CV` button renders only when non-null per `FR-017`).
- **`public/og-image.png`** & **`src/app/icon.svg`** — Favicon and Open Graph preview image once brand name is confirmed (`DEP-001`, `DEP-009`).
- **Next.js Image Config:** If `output: 'export'` is enabled for static hosting, configure `images: { unoptimized: true }` in `next.config.ts` and store pre-sized, compressed `.webp`/`.png` assets in `public/`. If hosted on Vercel without static export, standard Next.js `<Image>` optimization works out of the box.

---

## 7. Styling Architecture

- **Compiled Tailwind CSS** (zero Play CDN) configured with the exact **29 verified color tokens**, spacing scale (`gutter-xs`–`section-lg`), border radii (`sm`–`full`), typography sizes (including `-mobile` counterparts), and motion tokens (`120ms`, `220ms`, `150ms`) from `docs/design/design-system.md`.
- **Fonts via `next/font/google`** in `src/app/layout.tsx`:
  - `Space_Grotesk` (`600`, `700`) → CSS variable `--font-space-grotesk`
  - `Inter` (`400`, `500`) → CSS variable `--font-inter`
  - `JetBrains_Mono` (`500`) → CSS variable `--font-jetbrains-mono`, mapped with **`monospace`** fallback (fixing the prototype `sans-serif` bug).
- **`src/app/globals.css`:**
  - Base dark surface (`bg-surface text-on-surface antialiased`), `::selection` highlight, smooth scroll optional with `@media (prefers-reduced-motion: reduce)` resetting animations and transitions (`A11Y-006`).
  - Form control border token tweak (`A11Y-002` pending `DA-08`) centralized in Tailwind classes / CSS custom properties.
- **No CSS-in-JS / no Sass:** Pure Tailwind utility composition with a minimal `cn()` helper (`clsx` + `tailwind-merge` optional, or a 3-line native helper) keeps styling predictable and zero-runtime.

---

## 8. SEO Architecture

- **Root Metadata (`src/app/layout.tsx`):** `title.template` (`"%s — <Display Name>"`), default description, `metadataBase` (conditional on confirmed domain `DEP-009`), dark `themeColor` (`#090E17`).
- **Per-Page Metadata:** Each `page.tsx` exports static `metadata` (`title`, `description`).
- **Dynamic Case Study Metadata:** `src/app/projects/[slug]/page.tsx` exports `generateMetadata()` producing unique title/description per project.
- **Conditional Crawl Files:** Once the production domain is supplied (`DEP-009`), add `src/app/sitemap.ts` and `src/app/robots.ts` (both static-export compatible with `export const dynamic = 'force-static'`).
- **Structured Headings:** Exactly one `<h1>` per page with logical `<h2>`–`<h3>` outline (`SEO-002`).

---

## 9. Performance Strategy

- **Static Pre-Rendering:** Every page compiles to static HTML/CSS with zero server compute or database latency.
- **Minimal Client JS:** Only 4 small interactive islands ship client interactivity; all content sections remain Server Components.
- **Font Optimization:** `next/font/google` self-hosts fonts at build time (zero external Google Fonts runtime request, zero layout shift via `display: 'swap'`).
- **Icon Efficiency:** Bundled inline SVG icons (`lucide-react`) avoid downloading the large `Material Symbols` icon font file (`Q-10`).
- **Lightweight Styling:** Compiled, tree-shaken Tailwind CSS replaces the runtime Tailwind Play CDN.
- **Image Discipline:** Proper `width`/`height` or `aspect-*` containers prevent Cumulative Layout Shift (CLS) on both placeholder frames and future real images.

---

## 10. Error Handling

Because there is no backend or database, error handling focuses cleanly on **routing, empty filters, missing media, and form input**:

| Scenario | Handling | Reference |
| --- | --- | --- |
| **Unknown top-level URL** | `src/app/not-found.tsx` renders branded 404 screen with link to `/` and `/projects`. | `PG-009` |
| **Invalid `/projects/[slug]`** | `notFound()` triggers `src/app/projects/[slug]/not-found.tsx` (`Case Study Not Found` + `Back to Projects`). | `FR-010` |
| **Zero matching projects after filter** | `ProjectFilterGrid` renders `0 MATCHES_FOUND` empty state with `Reset filters` button. | `FR-008` |
| **Missing portrait / screenshot** | `MediaFrame` renders honest labeled placeholder frame (or approved SVG diagram) — never a broken `<img>` icon. | `ui-state-library` |
| **Missing CV PDF** | `site.cvPath === null` hides or disables `Download CV`. | `FR-017` |
| **Missing email / social URLs** | Null/empty contact fields render pending text state rather than broken `#` links. | `FR-016` |
| **Invalid contact form input** | Client-side validation displays summary banner, inline error messages (`aria-describedby`), and `aria-invalid="true"`. | `FR-013` |
| **Unexpected client render error** | Optional `src/app/error.tsx` boundary with safe plain-language message and `Try again` reset button (no stack traces exposed). | Best practice |

---

## 11. Folder Structure

```text
c:\Projects\Mahi's Portfolio\
├── docs/                                # Existing documentation & design references (untouched)
│   ├── architecture/
│   │   └── FRONTEND_ARCHITECTURE.md     # This document
│   ├── design/                          # Source design system, PNGs & HTML prototypes
│   ├── project-management/              # PROJECT_AUDIT.md
│   ├── quality/                         # DESIGN_AUDIT.md
│   └── requirements/                    # PROJECT_BRIEF.md, SRS.md
├── public/                              # Static files served at root
│   ├── cv/                              # Future CV PDF (empty until provided)
│   └── images/
│       ├── profile/                     # Future portrait photo
│       └── projects/                    # Future lab screenshots by slug
├── src/
│   ├── app/                             # Next.js App Router pages & metadata
│   │   ├── layout.tsx                   # Root layout, fonts, SkipLink, Header, Footer
│   │   ├── globals.css                  # Tailwind directives, base dark theme, reduced-motion
│   │   ├── not-found.tsx                # Global 404 page
│   │   ├── error.tsx                    # Safe client error boundary
│   │   ├── page.tsx                     # Home (/)
│   │   ├── about/page.tsx               # About (/about)
│   │   ├── skills/page.tsx              # Technical Skills (/skills)
│   │   ├── experience/page.tsx          # Experience (/experience)
│   │   ├── projects/
│   │   │   ├── page.tsx                 # Projects & Technical Labs (/projects)
│   │   │   └── [slug]/
│   │   │       ├── page.tsx             # Dynamic Case Study (/projects/[slug])
│   │   │       └── not-found.tsx        # Case Study Not Found (404)
│   │   ├── services/page.tsx            # Services (/services)
│   │   └── contact/page.tsx             # Contact (/contact)
│   ├── components/
│   │   ├── layout/                      # Header, MobileDrawer, Footer, Breadcrumb, SkipLink, Container
│   │   ├── ui/                          # Button, Card, Badge, SectionHeader, EmptyState, MediaFrame
│   │   └── sections/
│   │       ├── home/                    # TopologyMonitor
│   │       ├── projects/                # ProjectCard, ProjectFilterGrid, ProjectDiagram, CaseStudyGallery
│   │       └── contact/                 # ContactForm
│   ├── data/                            # Typed static content (single source of truth)
│   │   ├── site.ts                      # Identity, nav, contact info, social links, cvPath
│   │   ├── about.ts                     # Bio, focus areas, education, CSL training, learning tracks
│   │   ├── skills.ts                    # 8 categories, ongoing study, professional skills
│   │   ├── experience.ts                # Shohoz.com internship, practical areas, focus
│   │   ├── projects.ts                  # 4 detailed labs + 3 gallery slides each
│   │   └── services.ts                  # 7 home teasers, 10 services, 4-step process
│   ├── lib/
│   │   ├── cn.ts                        # Tiny class-name merge helper
│   │   └── validation.ts                # Pure client-side contact form validator
│   └── types/
│       └── portfolio.ts                 # Shared TypeScript interfaces
├── next.config.ts                       # Next.js configuration (static-export ready)
├── tsconfig.json                        # Strict TypeScript config with @/* path alias
├── eslint.config.mjs                    # ESLint (Next.js core-web-vitals + TS)
└── package.json                         # Dependencies & scripts (no backend/DB packages)
```

> **Note on Exclusions:** No `src/app/api/`, no `prisma/` or `db/`, no `middleware.ts` auth guard, and no `.env` secrets are included, keeping the repository strictly aligned with `EXC-001`–`EXC-004`.
