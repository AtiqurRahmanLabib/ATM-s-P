# Mahi's Portfolio

Frontend-only **Next.js (App Router)** portfolio project initialized from the approved requirements, architecture, and dark-tech design system documentation in `docs/`.

> **Architecture Constraint:** Frontend-only static architecture. No backend server, database, authentication, or custom API routes (`app/api/*`).

## Tech Stack

- **Framework:** Next.js (App Router) + React
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS (compiled build with verified tokens from `docs/design/design-system.md`)
- **Fonts:** `Space Grotesk`, `Inter`, and `JetBrains Mono` (fallback: `monospace`) via `next/font/google`
- **Icons:** `lucide-react`
- **Utilities:** `clsx`, `tailwind-merge`
- **Linting:** ESLint (`eslint-config-next`)

## Scripts

```bash
npm run dev        # Start local development server
npm run lint       # Run ESLint checks
npm run typecheck  # Run TypeScript strict type-checking (tsc --noEmit)
npm run build      # Create production build
npm run start      # Serve production build locally
```

## Project Structure

```text
├── docs/                  # Requirements, audit, architecture, QA & untouched design assets
├── public/
│   ├── cv/                # Future CV PDF (empty until supplied)
│   └── images/
│       ├── profile/       # Future portrait photo
│       └── projects/      # Future project screenshots
├── src/
│   ├── app/               # App Router layout, global styles, metadata, 404 & pages
│   ├── components/
│   │   ├── layout/        # Header, MobileDrawer, Footer, Breadcrumb
│   │   ├── ui/            # Reusable design-system primitives (Badge, Card, MediaFrame, SectionHeader)
│   │   └── sections/      # Home & projects section components (including ProjectDiagram & CaseStudyGallery)
│   ├── data/              # Typed static portfolio content modules & navigation
│   ├── lib/               # Shared helpers (cn.ts, url.ts)
│   └── types/             # Shared TypeScript interfaces
```

## Key Documentation

- [Project Brief](docs/requirements/PROJECT_BRIEF.md)
- [SRS](docs/requirements/SRS.md)
- [Frontend Architecture](docs/architecture/FRONTEND_ARCHITECTURE.md)
- [Tech Stack](docs/architecture/TECH_STACK.md)
- [Decision Log](docs/architecture/DECISION_LOG.md)
- [Design System](docs/architecture/DESIGN_SYSTEM.md)
- [Component Architecture](docs/architecture/COMPONENT_ARCHITECTURE.md)
- [Design Audit](docs/quality/DESIGN_AUDIT.md)
- [Testing Strategy](docs/quality/TESTING_STRATEGY.md)
- [Accessibility Checklist](docs/quality/ACCESSIBILITY_CHECKLIST.md)
- [Project Roadmap](docs/project-management/PROJECT_ROADMAP.md)
- [Task Breakdown](docs/project-management/TASK_BREAKDOWN.md)
