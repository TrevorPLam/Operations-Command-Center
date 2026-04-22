# Trevor Lam — Operations Portfolio

A modern, dashboard-style personal portfolio for an Operations Leader & Chief of Staff. Designed as an "operations command center" (Linear meets a McKinsey case study) with a deep navy palette, blue/teal accent, and mono-style metrics.

## Stack
- **Frontend**: React + Vite + TypeScript (the closest available template; Astro was requested but not present in the workspace).
- **Routing**: wouter v3.
- **State/data**: Hardcoded TypeScript modules in `src/data/` — no backend.
- **UI**: Tailwind v4 + shadcn/ui + lucide-react icons + framer-motion + recharts.
- **Theme**: next-themes, defaults to dark.

## Structure (artifacts/portfolio)
- `src/App.tsx` — top-level providers, wouter Switch, ⌘K listener, ScrollToTop.
- `src/components/layout/` — Sidebar, Header, Footer, DashboardLayout, ThemeProvider.
- `src/components/common/` — MetricCard, Breadcrumbs, SearchBar, Timeline, ActivityFeed, TrustBadge, SectionHeader, PageContainer, PageMeta.
- `src/pages/` — Dashboard, Capabilities (+ detail), Cases (+ detail), Connect, Lab, LearningLog (+ detail), Projects (+ detail), TechStack, Resources, Playbooks (+ detail), Templates (+ detail), SkillsMatrix, Search, Archive, NotFound.
- `src/data/` — typed content modules (capabilities, cases, learning-logs, projects, activity, playbooks, templates, tech-stack, skills-matrix).

## Routes
`/`, `/capabilities`, `/capabilities/:slug`, `/cases`, `/cases/:slug`, `/connect`, `/lab`, `/lab/learning-log`, `/lab/learning-log/:slug`, `/lab/projects`, `/lab/projects/:slug`, `/lab/tech-stack`, `/resources`, `/resources/playbooks`, `/resources/playbooks/:slug`, `/resources/templates`, `/resources/templates/:slug`, `/resources/skills-matrix`, `/search`, `/archive`.

## Design constraints
- No emojis anywhere.
- Mono font on all numeric metrics and uppercase eyebrows.
- Dark mode is default; toggle in sidebar.
- Persistent left sidebar on desktop; Sheet drawer on mobile.
- Heavy use of cards + grids + tables.

## Notable behaviors
- ⌘K / Ctrl+K navigates to `/search`.
- "Download Resume" links to `/resume.pdf` (placeholder file — not yet shipped).
- "Export PDF" on case detail triggers `window.print()`.
- LinkedIn placeholder: `https://linkedin.com/in/trevor-lam`. Email: `trevor@trevorlam.co`.
- Search builds a client-side index across every data module.
- Archive groups cases, learning logs, and projects chronologically by year with type filters.

## Wouter v3 note
`<Link>` renders the `<a>` itself — never nest `<a>` inside `<Link>`. All Link usage in this codebase passes className/onClick directly on `<Link>`.
