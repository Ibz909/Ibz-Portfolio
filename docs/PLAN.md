# Phase 1 — Inspection and plan

_Written 2026-11-27. Plan only. Nothing is scaffolded yet._

## 1. Folder and git state

- The folder held `CLAUDE.md`, `docs/SPEC.md`, `docs/KICKOFF.md` and `design/reference.png`. There was no git repo.
- Ran `git init` (branch `master`) and added `origin` = https://github.com/Ibz909/Ibz-Portfolio.git. Nothing is committed or pushed.
- Node 22.23.4 and npm 10.9.9 are installed locally. Next 16 needs Node ≥ 20.9.

## 2. Finance-Tracker: verified features

I cloned it into a temporary folder outside this repo and checked its README against `src/features/*`, `src/services/*` and its CI and deploy workflows.

**The app has been rebranded to "PencePlot"** ("Your money, in focus."). It has a live demo at https://ibz909.github.io/Finance-Tracker/, deployed by GitHub Actions after CI passes.

**Implemented (README claim plus matching code):**

| Feature | Evidence |
|---|---|
| Transactions: add, edit, delete, search, filter (type, category, date), sort, filters kept in the URL | `features/transactions`, `useTransactionFilters` |
| Overview: monthly net cash flow, income, expenses, savings rate, cash-flow chart, recent activity | `features/dashboard` |
| Budgets: an overall monthly limit with daily allowance, per-category limits, On track / Nearing limit / Over budget | `features/budgets` |
| Analytics: income vs expenses, spending trend, category breakdown over 1/3/6/12 months, with text summaries and data tables | `features/analytics` |
| Recurring transactions: catch-up on app open, pause, resume, edit, month calendar | `features/recurring` (`catchUp.ts`) |
| Savings goals: deposits, withdrawals, required monthly amount | `features/savings` |
| CSV import (validated, previewed, de-duplicated) and export (formula-injection safe) | `features/importExport`, `services/csv` |
| Light, dark and system themes with no flash on load | `services/theme`, `ThemeProvider` |
| Demo data toggle (six months of labelled fictional data) | `features/demo` |
| Safe reset with typed confirmation | `features/settings` |
| Versioned local storage with migrations, behind a swappable `DataRepository` | `services/storage` |
| Money stored as integer pence, dates as calendar strings | `utils/money`, `utils/dates` |
| Accessibility work: axe-core tests, contrast tests, keyboard support | `src/test/axe.ts`, `themeContrast.test.ts` |
| CI (typecheck, lint, test, build) and GitHub Pages deploy | `.github/workflows` |

**Stack (from `package.json`):** React 19, TypeScript (strict), Vite 8, Tailwind CSS v4, React Router 8, React Hook Form, Zod 4, Recharts, date-fns, Lucide, Vitest, RTL and axe-core.

**Planned or not built (README "Limitations"):** accounts and sync across devices, full backup and restore for all data (CSV covers only transactions), and currencies other than GBP (excluded on purpose).

**Not verified:** the README says "over 650 tests". A grep finds 65 test files with about 520 `it`/`test` calls (parameterised cases would add more), but I haven't run the suite. I won't quote a test count on the site unless you want me to run it.

**Note:** the repo has real screenshots in `docs/screenshots/` (dashboard-light, analytics-dark, budgets-mobile) that show fictional demo data. See the questions in §6.

## 3. Stack and versions (npm, checked today)

| Package | Version | Note |
|---|---|---|
| next / create-next-app / eslint-config-next | 16.4.6 | App Router, Turbopack default |
| react / react-dom | 19.3.1 | |
| typescript | **~6.0.x** (pinned) | The latest is 7.0.2, but typescript-eslint supports only `<6.1`, so I pin 6.0 to keep linting working. |
| tailwindcss / @tailwindcss/postcss | 4.3.5 | CSS-first `@theme` in `globals.css`, no `tailwind.config` |
| motion | 14.14.0 | `motion/react`, used selectively |
| lucide-react | 1.81.0 | UI icons. Brand icons are not in v1. |
| simple-icons | 16.38.1 | Import single icons (`siReact` and so on) and render the path in our own `<BrandIcon>`. **LinkedIn isn't in Simple Icons**, so I'll add one small local LinkedIn SVG. |
| shiki | 4.6.0 | Server-only, used for the `about-me.ts` window |
| cmdk | 1.1.1 | Command palette (Phase 6) |
| next-themes | 0.4.6 | `class` strategy, no theme flash |
| react-hook-form 7.92 · @hookform/resolvers 7.0.9 · zod 4.6.7 | | Contact form |
| resend | 6.40.1 | Optional, env-gated (Phase 6) |
| geist | 1.9.2 | Geist Sans and Geist Mono through `next/font` |
| vitest 5.1 · @vitejs/plugin-react 6.3 · @testing-library/react 16.3 · jsdom 31 | | Unit and component tests |
| @playwright/test | 1.65.1 | E2E |
| eslint 10 · prettier 3.10 · prettier-plugin-tailwindcss 0.8 | | |

Exact pins are decided at install time, and I'll check current docs then (Next 16 `create-next-app` flags, Tailwind v4 PostCSS setup, Vitest config for Next).

**Scaffolding into a non-empty folder:** run `npx create-next-app@16 <scratch>/ibz-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-git` in a temporary directory. Copy everything except `node_modules`, `.git` and any `README.md` clash into the repo root with `rsync --ignore-existing`, so `CLAUDE.md`, `docs/` and `design/` can't be overwritten. Then run `npm install` in the root and remove the boilerplate.

## 4. Plan

### 4.1 Design tokens (`src/app/globals.css`)

- **Two layers:** semantic CSS variables on `:root` (light) and `.dark` (dark, the default), exposed to Tailwind through `@theme inline`. Components only use semantic names (`bg-surface`, `text-muted`, `border-subtle`, `ring-focus`) and never raw hex values.
- **Colour roles:** `bg`, `bg-deep`, `bg-alt`, `surface`, `surface-raised`, `border`, `border-strong`, `text`, `text-secondary`, `text-muted`, `accent`, `accent-hover`, `accent-soft` (tinted background), `accent-text` (accent tuned for text contrast), `highlight`, `success`, `error`, `focus`, and code-syntax colours (`syn-keyword`, `syn-string`, `syn-prop`, `syn-punct`, `syn-line`).
- **Dark:** the SPEC §8 starting values. Before Phase 2 sign-off I'll check contrast for each text/background pair (≥ 4.5:1 for text, ≥ 3:1 for UI and focus).
- **Light:** designed separately. Cool off-white page (around `#F6F8FB`), white surfaces with grey borders, slate text (around `#0F172A` / `#475569`), and a deeper blue accent (around `#2563EB`, with `#1D4ED8` for text) so links pass AA. Soft layered shadows replace the dark theme's border glow.
- **Also tokenised:** a type scale (fluid `clamp()` for display and headings), section spacing (`--space-section` 72–112px desktop, 40–64px mobile), content width (`--content-max` around 1280px) and gutters, radii (sm, md, lg; moderate, never pill-heavy), shadows (per theme), durations and easing, z-index layers, and `--dock-offset` for `scroll-margin-top`.
- **Fonts:** Geist Sans for the UI and Geist Mono only for routes, code, terminal, labels and shortcuts.
- **Background geometry:** one subtle, non-interactive decorative layer (faint grid plus angled navy planes, as in the reference) at very low opacity, toned down in light mode and static under reduced motion.

### 4.2 Component architecture

Server components by default. Client components are marked ★.

```text
src/app/
  layout.tsx            fonts, ThemeProvider, skip link, Dock, Footer, overlays host
  page.tsx              composes the homepage sections in order
  projects/[slug]/page.tsx   generateStaticParams from projects.ts
  cv/ changelog/ not-found.tsx  sitemap.ts robots.ts  api/contact/route.ts
src/components/
  layout/      Section (id, label, heading, scroll-margin), Container, Footer, BackgroundGeometry
  navigation/  Dock, DockLinks★ (active section via IntersectionObserver), MobileMenu★, Monogram
  sections/    Hero, RotatingDescriptor★, CodeWindow (Shiki, server), FeaturedProject,
               ShortcutCards, About, Technologies, Experience, Contact
  projects/    ProjectExplorer★, ExplorerList, ExplorerPreview, ComingSoonSlot,
               ProjectPreviewPlaceholder, CaseStudy/* (one block per optional field), Gallery★
  terminal/    TerminalDialog★  (registry in lib/terminal)
  command-palette/ CommandPalette★ (cmdk)
  contact/     ContactForm★
  ui/          Button/LinkButton, ExternalLink, TechTag, BrandIcon, IconButton, Tooltip, Dialog★
src/providers/ ThemeProvider★ (next-themes), OverlayProvider★ (palette and terminal open state)
src/hooks/     useActiveSection, useReducedMotion wrapper, useHotkey
src/lib/       projects.ts (selectors, explorer slots), nav.ts, terminal/{registry,parse}.ts,
               contact-schema.ts, rate-limit.ts, structured-data.ts
src/types/     content.ts (all content interfaces)
src/data/      profile, projects, skills, experience, education, socials, changelog, site
```

- **Overlay state:** a single small context (`OverlayProvider`) controls whether the palette or terminal is open, so the dock buttons, ⌘K and terminal commands share it. No other global state.
- **Navigation:** `nav.ts` defines the section list once (id, route label, anchor). The dock, footer, palette and terminal all read from it. On other pages, links are `/#about` and so on.
- **Code window:** Shiki renders HTML server-side at build time, with the theme mapped to our syntax CSS variables so it works in both themes. A visually hidden `<dl>` (or the `aria-describedby` text) repeats the content for screen readers.

### 4.3 Content models (`src/types/content.ts` + `src/data/*`)

- `Project` exactly as in SPEC §27, plus `ProjectScreenshot { src; alt; caption?; width; height }`, `ProjectChallenge { challenge; solution }`, `ProjectLink`, and `TechId` (a union of keys into `skills.ts`, so project tags and the toolkit share one icon and label source).
- `Skill { id; label; category; icon?; context: ("university" | "personal-project" | "exploring")[]; note? }`.
- `ExperienceEntry` and `EducationEntry` follow the SPEC §21 fields. Dates are optional `{ start?: string; end?: string | "present" }`, and missing dates are left out of the output.
- `Profile` (name, descriptors[], intro, bio, approach[], musicNote, codeSnippet), `Social`, `ChangelogEntry`.
- `site.ts` holds `MIN_EXPLORER_SLOTS = 3`, `cv: { available: false, path, lastUpdated? }`, `contact: { email?: undefined }`, the version and the site URL (once known).
- **Integrity:** a `validateProjects()` utility asserts unique `id` and `slug` values. It is unit-tested and also runs in `generateStaticParams`, so a duplicate fails the build.

**Coming-soon slots:**

```ts
type ExplorerSlot =
  | { kind: "project"; project: Project }
  | { kind: "coming-soon"; index: number };   // index is 2, 3, …

function getExplorerSlots(projects: Project[], min = site.MIN_EXPLORER_SLOTS): ExplorerSlot[] {
  const real = projects.filter(p => p.status !== "planned").map(p => ({ kind: "project", project: p }));
  const pad = Math.max(0, min - real.length);
  return [...real, ...Array.from({ length: pad }, (_, i) => ({ kind: "coming-soon", index: real.length + i + 1 }))];
}
```

The explorer renders `"Project {index} — Coming soon"` for padding slots. Each one gets a muted icon, an "In development, check back soon." line and a placeholder preview, with no tech, links or Learn more button. Because the slots are derived, adding a second real project leaves one slot ("Project 3 — Coming soon"), and three real projects leave none. There are unit tests for 0, 1, 3 and 5 projects.

The Finance Tracker entry uses only the verified features from §2, with the README limitations in `plannedFeatures`. Its `aiAssistance`, `motivation`, `challenges` and `personalContributions` fields stay empty until you supply them, and the case study hides those sections.

### 4.4 Phase breakdown (SPEC §36)

1. **Inspection and plan** (this document)
2. **Foundation and visual direction:** scaffold, tooling scripts (dev, build, lint, typecheck, test, test:e2e, format), tokens and both themes, fonts, data files and types, layout shell, dock (desktop and mobile), hero with the Shiki code window and rotating descriptors. *Visual review stop.*
3. **Upper homepage:** featured project (placeholder or real screenshot frame), shortcut cards, spacing pass and first-screen polish.
4. **Expanded homepage:** About, Technologies, Project Explorer (with slots and tests), Education, Contact UI, footer.
5. **Pages:** case study, CV (both states), changelog, 404, metadata, OG image, sitemap, robots, Person JSON-LD.
6. **Interactive:** terminal, command palette, theme refinement, one or two Easter eggs, Motion pass, `/api/contact` with Resend and the honest fallback.
7. **Design refinement:** no plugins.
8. **Validation:** full suite, Playwright flows, responsive checks at 320–1920px, a11y, security headers and Lighthouse (measured).
9. **Docs and deploy prep:** README, `.env.example`, how-to guides, Vercel notes.

**Reversible choices I've made:** pinning TypeScript to 6.0; a local LinkedIn SVG; `simple-icons` (the raw package) instead of a React wrapper; Geist over Inter (it matches Finance-Tracker); default theme dark with no system preference unless you'd rather follow the OS; branch `master` as `git init` created it (I can rename it to `main` when you allow a commit).

## 5. Content still needed from you

**Needed soon (Phases 2–4):**

1. ~~Project name~~ **Answered:** "PencePlot" (slug `penceplot`).
2. ~~Screenshots~~ **Answered:** use the three real repo screenshots (now in `public/images/projects/penceplot/`).
3. ~~Live demo link~~ **Answered:** show https://ibz909.github.io/Finance-Tracker/.
4. **Professional email** for Contact (optional; without it the page relies on LinkedIn, GitHub and the form).

**Needed later (Phases 5–6, then 9):**

5. **CV PDF** (`public/documents/ibrahim-murtaza-cv.pdf`) and its last-updated date. Until then the CV page shows the LinkedIn fallback.
6. **Education details:** graduation year or dates, classification (if you want it shown), notable modules or final-year project.
7. **Experience entries:** organisation, role, type, location, dates, responsibilities and tech, when ready.
8. **Case study content** in your own words: motivation, challenges and solutions, personal contributions, lessons learned, and how you used AI (Claude Code and others) on Finance-Tracker.
9. **Resend:** an API key, a verified sender domain or address, and a recipient address (at deploy time, in Vercel env only, never in the repo).
10. **Domain** (for canonical URLs, sitemap and OG), if you have one. Otherwise the Vercel URL.
11. **Optional:** confirm the music line wording, and whether any university-only technologies (for example Java or SQL) should be added. I'll add nothing until you confirm.
