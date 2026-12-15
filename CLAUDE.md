# CLAUDE.md — Ibrahim Murtaza Portfolio

Full specification: `docs/SPEC.md`. Visual reference: `design/reference.png` (read the "Reference image notes" in SPEC §6 before using it).
Read only the SPEC sections you need for the current phase. Don't re-read the whole file every turn.

## Workflow (hard rules)
- Work **one phase at a time** (SPEC §36). At the end of each phase: give a short summary and **stop and wait for my approval**. Never start the next phase without it.
- **Do not use the Impeccable plugin, or any design-review or audit skills/plugins, until I explicitly ask.**
- Do not spawn subagents unless I ask.
- **Never** commit, push, change the git remote, deploy, or create GitHub repos without my explicit permission. No destructive git operations.
- Ask only when an important decision can't be made sensibly. Otherwise make a reversible choice and note it in the phase summary.
- Keep summaries concise. Don't paste large code blocks into chat after writing files.

## Content honesty (hard rules)
- Never invent personal content: dates, job titles, employers, achievements, statistics, testimonials, skills, features or projects.
- The real projects are **PencePlot** (https://github.com/Ibz909/PencePlot, formerly Finance-Tracker) and **TimeByGlobe** (https://github.com/Ibz909/History-Globe). Describe only features you can verify in their repos. Keep anything unverified in `plannedFeatures`, or leave it out.
- Empty project explorer slots (currently slot 3) show a clearly labelled **"Project N — Coming soon"** state. They have no fake titles, descriptions, screenshots or links, and they are not clickable as case studies. They are generated from data, so they disappear when real projects are added.
- Experience entries come from the CV (`public/documents/ibrahim-murtaza-cv.pdf`). Never add roles or details that aren't in it.
- No fake screenshots. Use an intentional preview placeholder until I supply real images.
- The contact form must never pretend to send. If Resend isn't configured, show an honest fallback that points to LinkedIn.
- No live Spotify, GitHub stats, contribution graphs, "Currently building" panels, avatars or AI chatbot.

## Stack
Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS v4 (CSS-first config) · Motion · Lucide React · Simple Icons (import individual icons) · Shiki (server-side only) · cmdk · next-themes · React Hook Form + Zod · Route Handlers + Resend · Vitest + React Testing Library · Playwright · ESLint + Prettier · npm · Vercel.
- Check official docs for current install and config steps. Don't add dependencies the spec doesn't need.
- Use server components by default and `"use client"` only where interaction needs it. No Redux, no database, no auth.

## Repo
- Local folder: `/Users/iby/Projects/Ibz-Portfolio`. GitHub: `https://github.com/Ibz909/Ibz-Portfolio.git`
- Build in the repo root (no nested app folder). `create-next-app` refuses a non-empty folder, so scaffold into a temporary directory and move the files in, keeping `CLAUDE.md`, `docs/` and `design/`.
- Keep content in typed data files under `src/data/` (profile, projects, skills, experience, education, socials, changelog, site). Components never hard-code personal content.

## Design
- Dark navy by default, plus a properly designed light theme (not just an inversion). Tokens are in SPEC §8 and centralised in `globals.css`.
- Use blue accents strategically. Use cards and pill tags sparingly, generous section spacing (SPEC §9), monospace only for technical details.
- Homepage order: dock → hero → GitHub/LinkedIn/CV cards → About → Project Explorer → Technologies → Experience & Education → Contact → footer. The Featured Project section is removed from the page for now (component kept in `src/components/sections/FeaturedProject.tsx`).
- Nav order matches scroll order: `/home /about /projects /experience /contact`.
- "View projects" (the hero button) scrolls to the **Project Explorer**.
- Meet WCAG 2.2 AA, respect `prefers-reduced-motion`, and make sure the terminal, command palette and Easter eggs never hold content that isn't available elsewhere.

## Quality
- No `any` types and no silenced errors. Run targeted tests during development, and the full typecheck, lint, test and build suite before signing off a phase that touches code.
- Never report tests, builds or email delivery as working unless you actually ran or verified them.

## Commands
`npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck` · `npm run format` / `format:check` · `npm run test` · `npm run test:e2e` · `npm run check` (all of typecheck, lint, format check, tests and build)

## Conventions (added in Phase 2)
- Tokens: semantic CSS variables in `src/app/globals.css` (`:root`/`.dark` = dark default, `.light` = light), exposed via `@theme inline`. Use `bg-surface`, `text-fg-muted`, `border-line-strong` and so on, never raw hex values in components.
- Theme: next-themes, class strategy, storage key `ibz-theme`. Use the `light:` variant for theme-specific styles, not JS checks.
- TypeScript is pinned to ~6.0 (typescript-eslint supports <6.1). Cache Components is on (Next 16 default): wrap async server-only work such as Shiki in `"use cache"`.
- Nav sections are defined once in `src/config/navigation.ts`. Site settings are in `src/config/site.ts`.

## Conventions (added in Phase 6)
- Terminal commands live in one registry, `src/lib/terminal/commands.ts`: pure functions over `src/data`, never `eval`. Anything there must also be reachable elsewhere on the site.
- The palette and terminal share `OverlayDialog` (Radix Dialog + Motion) and the open state in `OverlayProvider`, which also returns focus to the opener.
- Section reveals are the CSS `.reveal` class (scroll-driven animation, no JS). Don't hide content behind JS animations.
- Contact: `/api/contact` sends with Resend only when `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` are set (see `.env.example`); otherwise it returns 503 and the form shows the LinkedIn fallback. Rate limiting is in-memory and best-effort.

## Conventions (added in Phase 8)
- E2E and accessibility tests live in `tests/e2e` (Playwright + `@axe-core/playwright`), run against a production build on port 3100. Run `npx playwright install chromium` once per machine.
- Security headers, including a production-only CSP, are in `next.config.ts`. Don't add third-party scripts, fonts or images without updating the CSP. Zod runs `jitless` so it never probes for eval.
- `src/proxy.ts` returns a real 404 for unknown `/projects/[slug]` paths. It reads `src/data/projects.ts`, so new projects work automatically.
