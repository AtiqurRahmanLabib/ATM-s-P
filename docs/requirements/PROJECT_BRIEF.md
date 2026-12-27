# Project Brief & Software Requirements Specification

**Project Name:** Mahi's Portfolio  
**Document Path:** `docs/requirements/PROJECT_BRIEF.md`  
**Date:** 2026-12-27  
**Status:** Draft — Pending client confirmation on unresolved items (Section 9)  
**Primary Sources:**
- Stakeholder instruction in this session (`Project: Mahi's Portfolio`, frontend-only Next.js, no backend or database)
- `docs/project-management/PROJECT_AUDIT.md`
- `docs/design/design-system.md`
- `docs/design/html/*.html` (11 reference prototypes) and `docs/design/*.png` (11 desktop mockups)

> **Evidence Policy:** Every statement below is tagged as **Confirmed** (directly stated by the stakeholder or explicitly present in the provided design assets), **Assumption** (reasonable working inference pending approval), or **Unresolved** (missing or conflicting information requiring client sign-off). No personal data, URLs, credentials, or metrics have been invented.

---

## 1. Client Profile & Professional Identity

### Confirmed from Provided Design Assets

| Field | Value | Source | Status |
| --- | --- | --- | --- |
| Project / Repository Name | `Mahi's Portfolio` | Stakeholder prompt & workspace folder | **Confirmed** |
| Display Name in Design Assets | **Atikur Rahman** (`AR` monogram) | `design-system.md`, all HTML/PNG files | **Confirmed in design; relationship to "Mahi" Unresolved** |
| Professional Title | IT Support & Junior System Engineer | `design-system.md`, `home.html`, `about.html` | **Confirmed** |
| Location | Dhaka, Bangladesh (`UTC+6`) | `home.html`, `about.html`, `experience.html`, `contact.html` | **Confirmed** |
| Current Education | Final-semester Diploma in Engineering — Computer Science and Technology, **Infra Polytechnic Institute, Barisal** | `home.html`, `about.html`, `experience.html` | **Confirmed** |
| Prior Education | Secondary School Certificate (SSC), Science Group, `2022` — GPA `4.86 / 5.00` | `about.html` | **Confirmed** |
| Industry Experience | **IT Support Intern**, **Shohoz.com**, Dhaka, Bangladesh (`October 2026 – December 2026`, on-site IT operations) | `home.html`, `about.html`, `experience.html` | **Confirmed** |
| Completed Online Training *(not vendor certifications)* | **CSL Academy** online courses: Red Hat Certified System Administrator (RHCSA) course, IT Essentials course | `about.html` (explicit disclaimer) | **Confirmed** |
| Current Learning Tracks | CCNA, MikroTik RouterOS, Proxmox (cluster/ZFS/backups), Red Hat Service Automation with Ansible | `about.html`, `skills.html` | **Confirmed** |
| Core Focus Areas | Linux System Administration, IT Infrastructure, Server Administration, Networking, Virtualization, Technical Support | `home.html`, `about.html`, `experience.html` | **Confirmed** |
| Email Address | *Not supplied* (`[email placeholder]` / `[Email address pending]`) | `contact.html`, embedded footers | **Unresolved** |
| Phone Number | *Not supplied* (`[Phone number pending]`) | `contact.html` | **Unresolved** |
| GitHub Profile URL | *Not supplied* (`#github-placeholder` / `[GitHub profile URL pending]`) | `contact.html`, embedded footers | **Unresolved** |
| LinkedIn Profile URL | *Not supplied* (`#linkedin-placeholder` / `[LinkedIn profile URL pending]`) | `contact.html`, embedded footers | **Unresolved** |
| Portrait Photo | *Not supplied* (`Portrait placeholder · Photo pending`) | `home.html`, `about.html` | **Unresolved** |
| CV / Resume PDF | *Not supplied* | `ui-state-library.html` | **Unresolved** |

---

## 2. Website Objectives & Target Audience

### Confirmed Objectives (from `design-system.md` & prototypes)
1. **Present professional credibility** as an IT Support & Junior System Engineer through a calm, structured, dark-tech infrastructure aesthetic rather than flashy templates.
2. **Showcase practical, hands-on capabilities** across Linux administration, networking, server setup, virtualization, CCTV/NVR, and end-user IT support.
3. **Demonstrate real project work** via detailed infrastructure/lab case studies (problem/purpose, stack, responsibilities, workflow, features, learnings, gallery).
4. **Clearly distinguish verified qualifications from ongoing study**, explicitly marking CSL Academy courses as completed online training (not official vendor certifications) and ongoing study as in-progress.
5. **Convert visitors into career or support conversations** for entry-level IT Support, Junior System Administrator, and Infrastructure Operations roles (on-site Dhaka or remote) or technical support collaborations.

### Confirmed Target Audience (from `design-system.md`, `contact.html`)
- IT hiring managers and technical recruiters
- Infrastructure leads and engineering teams
- Managed Service Providers (MSPs)
- Professional contacts seeking IT support, server setup, or infrastructure collaboration

---

## 3. Required Pages & Sections

Confirmed page inventory derived from the 8 page prototypes + global layout and state library:

| Route *(Proposed Assumption)* | Page | Required Sections (Confirmed in HTML/PNG) |
| --- | --- | --- |
| `/` | **Home** | 1. Hero (eyebrow, name, title, summary, `Explore My Projects` + `Contact Me` CTAs, `infra-lab // topology-monitor` visual card)<br>2. Quick Profile Metrics (Education, Institution, Internship, Period, Location, Focus)<br>3. About Teaser (`01 // ABOUT_ME`, portrait area, summary, `Read More About Me`)<br>4. Core Infrastructure & Support Capabilities (`02 // TECHNICAL_EXPERTISE` — 6 category cards)<br>5. Featured Projects (`03 // FEATURED_PROJECTS` — 4 project cards with `View Details`)<br>6. Practical Industry Experience (`04 // EXPERIENCE` — Shohoz.com summary + `View Experience`)<br>7. Services / Areas Where I Can Contribute (`05 // SERVICES` — 7 compact cards)<br>8. Connect CTA (`06 // CONTACT` — `Contact Me`) |
| `/about` | **About** | 1. Page Header & Breadcrumb (`Home / About`)<br>2. Professional Background (`01 // INTRODUCTION`) + Profile Summary Card (with portrait)<br>3. Professional Interests (`02 // FOCUS_AREAS` — 6 domain cards)<br>4. Education Timeline (Diploma in Engineering, SSC 2022)<br>5. Completed Training Courses (`04 // TRAINING_&_DEVELOPMENT` — CSL Academy disclaimer + 2 courses)<br>6. Current Learning (`05 // IN_PROGRESS` — 4 active tracks)<br>7. Career Direction (`06 // CAREER_DIRECTION`) + `View Projects` / `Contact Me` CTAs |
| `/skills` | **Technical Skills** | 1. Page Header & Breadcrumb (`Home / Skills`)<br>2. Core Infrastructure & Support Categories (8 cards: Operating Systems, Linux System Administration, Networking, Server & Web Technologies, Virtualization, IT Support & Hardware, Database, Productivity & Mail Tools)<br>3. Ongoing Technical Study (4 cards: CCNA, MikroTik RouterOS, Proxmox, Red Hat Service Automation with Ansible)<br>4. Professional / Interpersonal Skills (6 items: Problem Solving & Root Cause Analysis, Clear Technical Communication, Documentation & SOP Writing, Time Management & Prioritization, Team Collaboration, Continuous Self-Learning)<br>5. Contact CTA |
| `/experience` | **Experience** | 1. Page Header & Breadcrumb (`Home / Experience`)<br>2. Career Timeline (`01 // CAREER_TIMELINE` — Shohoz.com IT Support Intern, Oct–Dec 2026, 6 key responsibilities)<br>3. Areas of Practical Work (`02 // TECHNICAL_EXPOSURE` — 4 cards: Workstation & OS Readiness, Hardware & Peripherals, Local Network Troubleshooting, Support & Documentation)<br>4. From Academic Foundation to Live IT Support (`03 // PRACTICAL_DEVELOPMENT`)<br>5. Next Focus Areas (`04 // CAREER_INTEREST` — 4 tags)<br>6. Next Step CTA (`Explore Projects`, `Contact Me`) |
| `/projects` | **Projects & Technical Labs** | 1. Page Header & Breadcrumb (`Home / Projects`)<br>2. Category Filter Bar (`All Projects`, `Linux & Servers`, `Networking`, `Virtualization`, `IT Infrastructure`)<br>3. Project Listing (4 lab projects with visual/topology header, tags, summary, and detail link)<br>4. Empty Filter State (`0 MATCHES_FOUND` + `Reset filters` button)<br>5. Contact CTA |
| `/projects/[slug]` | **Project Case Study** | Dynamic route rendering 1 of the 4 case studies (`01 // WEB_STACK`, `02 // FILE_SERVICES`, `03 // VIRTUAL_TOPOLOGY`, `04 // SURVEILLANCE`) with:<br>1. Breadcrumb & Hero (title, visual/screenshot container)<br>2. Purpose & Background<br>3. Technologies Used<br>4. Hands-On Responsibilities<br>5. Technical Workflow (step-by-step)<br>6. Key Features<br>7. Project Gallery (viewer + 3 labeled thumbnails/slides per project)<br>8. Project Learnings<br>9. Next Step CTA + Case Study Not Found fallback state (per `ui-state-library.html`) |
| `/services` | **Services** | 1. Page Header & Breadcrumb (`Home / Services`)<br>2. Technical Services (10 cards: IT Support & Troubleshooting, Windows Installation & Configuration, Linux Installation & Configuration, Linux Server Setup & Administration, Apache Web Server & WordPress Hosting, Samba & NFS File Sharing, Network Setup & Configuration, Virtual Machine Setup & Management, CCTV & NVR Setup, Computer Hardware Installation & Troubleshooting)<br>3. Preferred Technical Areas (4 items: Linux Administration, IT Infrastructure, Server Administration, Virtualization)<br>4. How I Work (4-step process: Understand requirement → Assess environment → Configure/troubleshoot → Verify & document)<br>5. Contact CTA |
| `/contact` | **Contact** | 1. Page Header & Breadcrumb (`Home / Contact`)<br>2. Contact Information Cards (Email, Phone, Location, LinkedIn, GitHub)<br>3. Inquiry Form (`Full Name*`, `Email Address*`, `Subject*`, `Inquiry Type*`, `Message*`, inline validation, success/error banners)<br>4. Areas of Professional Interest (5 focus areas)<br>5. Base Location (`Dhaka, Bangladesh (UTC+6)`) |

### Shared Global Layout Components (Confirmed)
- **Header (`global-header`):** Sticky top bar (`h-16`), `AR` monogram + name/subtitle, 6 nav links (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Services`), primary `Contact Me` CTA button, mobile menu button + slide-out left navigation drawer (`drawer-left`).
- **Footer (`global-footer`):** Brand summary, 2-column page links (`Home`, `Skills`, `Projects`, `Contact`, `About`, `Experience`, `Services`), contact email + GitHub/LinkedIn/email icon links, copyright line (`© 2026 ... All rights reserved.`), location readout (`Dhaka, Bangladesh`).

### UI State Coverage (Confirmed from `ui-state-library.html`)
- Button states (default, hover, focus, disabled)
- Navigation states (default, active, focus)
- Card states (standard, highlighted, active selection, keyboard focus)
- Form states (empty, error/validation failed, validation passed / UI preview)
- Media states (loading placeholder, missing image placeholder)
- Edge states (Case Study Not Found, 0 Matching Labs, CV File Not Yet Uploaded)

---

## 4. Required Content & Features

### Confirmed Content Modules
1. **Static Portfolio Data Layer** (local TypeScript/JSON modules — no database/CMS): profile metadata, education, training courses, learning tracks, skills categories, experience entry, 4 detailed project case studies (each with 3 gallery entries), 10 services, 4 work-process steps.
2. **Dark Infrastructure Design System:** Exact 29 color tokens (`#090E17` canvas, `#111C2C` card, `#16B8C9` cyan accent, `#3B82F6` blue accent, `#1D293B` borders, semantic success/warning/error), typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), 8px spacing scale, corner radii, and motion durations.
3. **Interactive Project Category Filtering** on `/projects` with instant client-side filtering and a `Reset filters` empty state.
4. **Interactive Project Gallery Viewer** on `/projects/[slug]` allowing users to switch between thumbnails/slides for each project.
5. **Client-Side Contact Form Validation** on `/contact` supporting required fields, email format validation, inquiry type selection (`Job Opportunity`, `IT Support`, `Infrastructure Project`, `Professional Collaboration`, `Other`), accessible error messaging (`aria-describedby`), and clear status feedback.
6. **Optional / Conditional CV Download Action:** Explicitly specified in `ui-state-library.html` to remain **hidden or disabled** until an actual PDF file is supplied.

---

## 5. Navigation & User Journeys

### Navigation Structure (Confirmed)
- **Primary Header:** Brand logo (`/`) → `Home`, `About`, `Skills`, `Experience`, `Projects`, `Services` → Primary CTA: `Contact Me` (`/contact`).
- **Mobile Navigation:** Hamburger trigger opens `drawer-left` containing the same links (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Services`, `Contact`).
- **Breadcrumbs:** Sub-pages display `Home / <Section>` (and `Home / Projects / <Project>` on case studies).
- **Footer Navigation:** Full sitemap links + contact/social links.

### Key User Journeys (Derived from CTAs & Structure)
1. **Recruiter / Hiring Manager Evaluation:** Land on Home → scan Hero & Quick Metrics → jump to Experience or About (education, CSL Academy training vs. ongoing study) → check Skills → open Contact page to reach out.
2. **Technical Lead / Infrastructure Review:** Land on Home → click `Explore My Projects` (or a featured card) → filter projects by category (`Linux & Servers`, `Networking`, `Virtualization`, `IT Infrastructure`) → open Project Case Study → inspect workflow, technologies, responsibilities, learnings, and gallery → click `Contact Me`.
3. **IT Support / Service Inquiry:** Navigate to Services → review 10 service capabilities & 4-step working process → click `Contact Me` → fill out Inquiry Form (`IT Support` or `Infrastructure Project`) or use direct email/social links.
4. **Mobile Visitor Navigation:** Open site on phone → tap menu icon → navigate via slide-out drawer → tap link (drawer closes cleanly and focus returns/moves properly).
5. **Invalid / Missing Case Study Route:** Visit unknown project slug → view `Case Study Not Found` state → click back to `/projects`.

---

## 6. Functional Requirements

| ID | Requirement | Status |
| --- | --- | --- |
| FR-01 | Render all 8 portfolio views (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/projects/[slug]`, `/services`, `/contact`) as a frontend-only **Next.js** application using local static data. | **Confirmed** (Next.js frontend-only confirmed; exact route paths are proposed convention) |
| FR-02 | Implement a persistent, responsive global header with active-route indication (`aria-current="page"`) and a mobile slide-out drawer with Escape/backdrop close. | **Confirmed** |
| FR-03 | Implement a persistent global footer with site navigation links, contact info, social links (when supplied), copyright, and location. | **Confirmed** |
| FR-04 | Implement client-side category filtering on `/projects` across all 5 filter options (`All Projects`, `Linux & Servers`, `Networking`, `Virtualization`, `IT Infrastructure`) plus an empty state with `Reset filters`. | **Confirmed** |
| FR-05 | Render dynamic case study details for all 4 projects via clean routes (`/projects/[slug]`) with static generation (`generateStaticParams`) and a custom `not-found` state matching `ui-state-library.html`. | **Confirmed** (UI behavior confirmed; `generateStaticParams` is Next.js implementation assumption) |
| FR-06 | Provide an interactive gallery/thumbnail switcher on each project case study page, gracefully showing labeled placeholder frames until real screenshots are supplied. | **Confirmed** |
| FR-07 | Provide client-side form validation on `/contact` for `Full Name`, `Email Address`, `Subject`, `Inquiry Type`, and `Message`, with clear field-level errors and accessible ARIA attributes. | **Confirmed** |
| FR-08 | Because **no backend or database is permitted**, `/contact` submission MUST NOT fake email delivery. It must either use an approved client-only mechanism (e.g., `mailto:` fallback or user-approved third-party form endpoint) or explicitly display preview/unavailable submission feedback until configured. | **Confirmed constraint; exact delivery option Unresolved** |
| FR-09 | Keep the `Download CV` button hidden or disabled until a real CV PDF file is provided. | **Confirmed** (`ui-state-library.html`) |
| FR-10 | Keep CSL Academy courses (`RHCSA`, `IT Essentials`) explicitly labeled as *completed online training courses*, distinct from official vendor certifications and in-progress learning tracks. | **Confirmed** (`about.html`) |
| FR-11 | Render no broken `#` placeholder links in production for missing social profiles/email/phone; either populate verified URLs or show clear pending/disabled UI states. | **Confirmed** (derived from placeholders & quality standards) |

---

## 7. Non-Functional Requirements

| Category | Requirement | Status |
| --- | --- | --- |
| **Architecture** | Frontend-only Next.js application (zero custom backend server, zero database, zero auth). Static-export compatible (`output: 'export'` or standard static pre-rendering). | **Confirmed** (frontend-only Next.js); static-export flag is **Assumption** |
| **Design Fidelity** | Implement all 29 color tokens, typography hierarchy (`Space Grotesk`, `Inter`, `JetBrains Mono` with `monospace` fallback), 8px spacing scale, corner radii, and motion durations from `docs/design/design-system.md`. | **Confirmed** (monospace fallback fix flagged in audit) |
| **Responsiveness** | Fully responsive across desktop (`>= 1024px`, 12-col), tablet (`640–1023px`, 8-col), and mobile (`< 640px`, 4-col). No horizontal overflow. | **Confirmed** (`design-system.md`) |
| **Accessibility** | WCAG AA color contrast (`#F8FAFC`/`#94A3B8` on `#090E17`/`#111C2C`), semantic HTML landmarks, visible `2px` `#16B8C9` keyboard focus rings, ARIA labels/current states, form `aria-describedby` errors, and `prefers-reduced-motion` support. | **Confirmed** (`design-system.md`, prototypes) |
| **Performance** | Replace Tailwind Play CDN with a compiled Tailwind CSS build; optimize fonts via `next/font/google`; optimize future images via static assets/`next/image` config; zero unnecessary runtime dependencies. | **Assumption / Best Practice** |
| **Motion** | Fast, restrained transitions (`120ms` interactive, `220ms` drawer enter, `150ms` exit); animate only `transform`, `opacity`, `border-color`, `background-color`; no looping decorative animations except reduced-motion-safe status dot pulse. | **Confirmed** (`design-system.md`) |
| **SEO & Metadata** | Proper per-page `<title>` and `<meta name="description">`, semantic heading hierarchy (single `<h1>` per page). Open Graph, canonical URL, `sitemap.xml`, `robots.txt` once domain is known. | **Assumption** (domain **Unresolved**) |
| **Browser Support** | Modern evergreen browsers (Chrome, Edge, Firefox, Safari) with graceful font fallbacks. | **Assumption** |

---

## 8. Explicit Exclusions & Constraints

### Confirmed Exclusions & Technical Constraints
- **No backend server / API routes / server-side business logic** (stakeholder-confirmed).
- **No database, CMS, or persistent storage** (stakeholder-confirmed).
- **No user authentication, accounts, or admin panel** (follows from frontend-only, no backend/database).
- **Frontend-only Next.js** (stakeholder-confirmed).
- **No unverified claims or invented data:** Do not fabricate metrics, certifications, company details, email addresses, phone numbers, social URLs, or testimonials.
- **No fake vendor certification claims:** CSL Academy courses must never be presented as official Red Hat or Cisco certifications.
- **Design exclusions (`design-system.md`):** Dark-only mode (no light-mode toggle required); explicitly avoids neon gaming aesthetics, excessive gradients, unnecessary glassmorphism, and fake terminal screenshots (note: hero topology monitor card tension flagged in Section 9).
- **Do not use Tailwind Play CDN in production** (prototype-only tool).

---

## 9. Assumptions & Unresolved Questions

### Working Assumptions (Require Client Confirmation)
1. **A-01 (Next.js Stack Defaults):** Use Next.js App Router + TypeScript + Tailwind CSS (compiled build) with `lucide-react` or Material Symbols icon font, deployed as static pages (e.g., Vercel / Netlify / Cloudflare Pages / GitHub Pages).
2. **A-02 (URL Structure):** Multi-page routes (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/projects/[slug]`, `/services`, `/contact`) replace the prototype hash anchors (`#about`, `#projects`, etc.).
3. **A-03 (Data Architecture):** All content lives in typed local data modules under `src/data/` so personal details, links, screenshots, and CV URL can be updated in one place without touching UI components.
4. **A-04 (Footer Normalization):** Standardize on `global-footer.html` styling (`bg-surface-container` + transition classes) across all pages rather than the slightly drifted embedded page footers.
5. **A-05 (Case Study Breadcrumb/Switcher):** Keep all 4 projects as dedicated static routes under `/projects/[slug]` with next/previous or switcher navigation and a clean 404 fallback.

### Unresolved Questions (Must Be Answered Before Final Launch)

| ID | Question | Impact |
| --- | --- | --- |
| **Q-01** | **Branding Name (`Mahi` vs. `Atikur Rahman`):** The project/folder is named `Mahi's Portfolio`, while all design files say **Atikur Rahman** (`AR`). Is Mahi a nickname (keep "Atikur Rahman" on-site), or should the displayed name/monogram change? | Global branding, `<title>`, logo, copyright |
| **Q-02** | **Direct Contact Details:** What are the real email address, phone number (optional — keep or omit?), GitHub URL, and LinkedIn URL? | Footer, Contact page, recruiter conversion |
| **Q-03** | **Contact Form Behavior (No Backend Constraint):** Since there is no backend/database, should the form: (a) open a pre-filled `mailto:` draft, (b) submit to a zero-backend third-party service (e.g., Formspree / Web3Forms / EmailJS), or (c) remain a clearly labeled UI preview / copy-email helper? | `/contact` functionality & user trust |
| **Q-04** | **Portrait Photo:** Will a real headshot/portrait photo be provided for Home and About, or should those slots use an intentional monogram/clean card instead? | Home & About visual polish |
| **Q-05** | **Project Screenshots & Diagrams:** Will real lab screenshots or custom architecture diagrams be supplied for the 4 projects (cards + 12 gallery slides), or should we build clean inline SVG topology diagrams in the meantime? | Projects & Case Study pages |
| **Q-06** | **CV / Resume PDF:** Should a `Download CV` button be added (and where: Header, Hero, About?) once a PDF is ready, or omitted for v1? | Header/Hero layout & recruiter flow |
| **Q-07** | **Hero Topology Monitor Widget:** `design-system.md` advises against *"fake terminal screenshots"*, while `home.png`/`home.html` includes a simulated `infra-lab // topology-monitor` widget with a `> systemctl status` line. Confirm keeping it as-is or refining it. | Home hero visual |
| **Q-08** | **Experience Dates & Timeline Verification:** Prototypes list **Shohoz.com IT Support Intern (`October 2026 – December 2026`)** and **Final-semester Diploma in Engineering**. Confirm exact dates, wording, and whether copyright should remain `© 2026`. | Accuracy of public resume data |
| **Q-09** | **Target Hosting & Domain:** Where will the site be hosted, and is there a custom domain (for SEO metadata, Open Graph, `sitemap.xml`, `robots.txt`)? | Deployment config & Next.js export mode |
| **Q-10** | **Icon Strategy:** Continue using Google Fonts `Material Symbols Outlined` (matching prototypes) or migrate to bundled inline SVG icons (e.g., `lucide-react`) for faster offline/first-paint reliability? | Performance & visual consistency |
