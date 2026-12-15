# Ibrahim Murtaza — Portfolio

A personal portfolio for Ibrahim Murtaza, Computer Science graduate. It's a fast, accessible Next.js site with a dark navy default theme and a designed light theme. It has a floating dock, a project explorer, case study pages, a command palette and a small terminal.

- **Live site:** not deployed yet (see [Deploying to Vercel](#deploying-to-vercel))
- **Projects:** [PencePlot](https://github.com/Ibz909/PencePlot), a private personal finance tracker, and [TimeByGlobe](https://github.com/Ibz909/History-Globe), an interactive historical atlas

## Contents

- [Features](#features)
- [Design direction](#design-direction)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Testing](#testing)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Updating content](#updating-content)
- [Environment variables and the contact form](#environment-variables-and-the-contact-form)
- [Deploying to Vercel](#deploying-to-vercel)
- [Known limitations](#known-limitations)

## Features

- **Homepage:** hero with a syntax-highlighted `about-me.ts` window, GitHub, LinkedIn and CV shortcuts, About, the Project Explorer, Technologies, Education, Contact and the footer.
- **Project Explorer:** real projects plus clearly labelled "Coming soon" slots. The slots are generated from data and disappear as real projects are added. It works with the keyboard (arrow keys, Home and End) and swipes on mobile.
- **Case studies** (`/projects/[slug]`): built from project data. Sections without content are left out, never padded. The screenshot gallery has a full-screen view that works with the keyboard.
- **CV page** (`/cv`): a PDF viewer with download links once a CV is added. Until then it shows an honest fallback that points to LinkedIn.
- **Changelog** (`/changelog`), a custom **404**, per-page metadata, an Open Graph image, sitemap, robots and Person structured data.
- **Command palette:** ⌘K or Ctrl K, or the dock button. It covers sections, projects, links, theme and the terminal.
- **Terminal:** the `>_` button. It has `help`, `about`, `projects`, `skills`, `theme`, history (↑/↓), Tab completion and a couple of hidden commands. Everything in it is also available elsewhere on the site.
- **Contact form:** validated on the client and the server, with a honeypot and rate limiting. It sends through Resend when configured, and otherwise says plainly that it isn't connected and points to LinkedIn. It never pretends to send.
- **Themes:** dark by default, plus a designed light theme. The choice is remembered, with no flash of the wrong theme on load.
- **Accessibility:** aims for WCAG 2.2 AA, including a skip link, visible focus, keyboard-operable dialogs, reduced-motion support and touch targets of at least 24px.

## Design direction

Calm and technical, without looking like a template. It uses a dark navy palette with blue accents used sparingly, Geist and Geist Mono (monospace only for technical details), generous spacing, hairline dividers rather than card grids, and small code details (the dock's `~/portfolio`, route-style nav labels and the code window). Motion is subtle: a hero entrance, scroll reveals, and palette and terminal transitions, all of which respect `prefers-reduced-motion`.

All colours are semantic tokens in [`src/app/globals.css`](src/app/globals.css). `:root`/`.dark` holds the dark theme and `.light` the light theme.

## Tech stack

| Area              | Choice                                                                      |
| ----------------- | --------------------------------------------------------------------------- |
| Framework         | Next.js 16 (App Router, Cache Components, Turbopack), React 19              |
| Language          | TypeScript (strict, pinned to ~6.0 for typescript-eslint)                   |
| Styling           | Tailwind CSS v4 (CSS-first config), next-themes                             |
| UI                | Lucide icons, Simple Icons (individual imports), cmdk, Radix Dialog, Motion |
| Code highlighting | Shiki (server-side only, cached at build time)                              |
| Forms             | React Hook Form and Zod (one schema shared by client and server)            |
| Email             | Resend, through a Route Handler                                             |
| Tests             | Vitest and React Testing Library; Playwright and axe-core                   |
| Tooling           | ESLint, Prettier (with the Tailwind plugin), npm                            |
| Hosting           | Vercel                                                                      |

## Getting started

You'll need **Node.js 20.9 or newer** (developed on Node 22) and npm.

```bash
git clone https://github.com/Ibz909/Ibz-Portfolio.git
cd Ibz-Portfolio
npm install
npm run dev
```

Open http://localhost:3000. Environment variables are optional for development: without them the site runs fully, and the contact form shows its "not connected" fallback. To set them, copy the example file:

```bash
cp .env.example .env.local
```

## Scripts

| Command                                   | What it does                                                                |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| `npm run dev`                             | Starts the dev server on port 3000.                                         |
| `npm run build`                           | Builds for production.                                                      |
| `npm run start`                           | Serves the production build.                                                |
| `npm run typecheck`                       | Type-checks with `tsc --noEmit`.                                            |
| `npm run lint`                            | Runs ESLint.                                                                |
| `npm run format` / `npm run format:check` | Formats with Prettier, or checks formatting.                                |
| `npm run test` / `npm run test:watch`     | Runs the unit and component tests (Vitest) once, or in watch mode.          |
| `npm run test:e2e`                        | Runs the Playwright end-to-end and accessibility tests.                     |
| `npm run check`                           | Runs everything except e2e: typecheck, lint, format check, tests and build. |

## Testing

**Unit and component tests** (Vitest and React Testing Library) sit next to the code they test as `*.test.ts(x)` files under `src/`. They cover the terminal command registry, the contact schema, API route and rate limiter, project utilities (including coming-soon padding), navigation helpers, and the explorer, theme toggle, palette, terminal, contact form, gallery, CV fallback and changelog components.

**End-to-end tests** (Playwright) live in [`tests/e2e`](tests/e2e). They build the site and serve it on port 3100, then test desktop Chrome and a Pixel 7. The flows are:

- section navigation
- opening the case study
- the explorer
- theme persistence
- the palette and terminal
- the contact form fallback
- mobile navigation
- 404s
- loading every page with no console errors or CSP violations

`a11y.spec.ts` runs axe (WCAG 2.0, 2.1 and 2.2, levels A and AA) on every route in both themes.

The first time on a new machine, install the test browser:

```bash
npx playwright install chromium
npm run test:e2e
```

## Project structure

```text
src/
  app/                    Routes (App Router)
    page.tsx              Homepage
    projects/[slug]/      Case study pages, generated from src/data/projects.ts
    cv/  changelog/       Standalone pages
    api/contact/          POST /api/contact (Resend)
    not-found.tsx         Custom 404
    layout.tsx            Fonts, metadata, theme, dock, footer, overlays
    globals.css           Design tokens, themes and global styles
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg  apple-icon.tsx
  components/
    sections/             Homepage sections (Hero, About, Technologies, ...)
    projects/             Explorer tabs and panels, project preview frame
    case-study/           Case study layout and screenshot gallery
    overlays/             Command palette, terminal, shared dialog shell
    navigation/           Dock, nav, mobile menu, theme toggle
    contact/              Contact form
    layout/ pages/ ui/    Shared layout pieces and small UI components
  config/                 site.ts (settings), navigation.ts (sections)
  data/                   All personal content (see "Updating content")
  hooks/                  Active section, reduced motion, theme switching
  lib/                    Pure helpers: projects, dates, schema, email,
                          rate limit, terminal commands, metadata
  providers/              Theme and overlay (palette/terminal) state
  types/content.ts        Types for every piece of content
  proxy.ts                Real 404 status for unknown project slugs
tests/e2e/                Playwright and axe tests
public/                   Images, and the CV PDF once added
docs/                     Specification and build plan
```

## How it works

- **Why Next.js?** The pages are mostly static content. Next.js prerenders them at build time into fast HTML, and still gives us a server route for the contact form, built-in image optimisation, metadata and a good Vercel deploy story.
- **Server vs client components:** components are server components by default. They render on the server and ship no JavaScript. Only the parts that need interaction are marked `"use client"`:
  - the dock's active state and mobile menu
  - the theme toggle
  - the rotating descriptor
  - the explorer tabs
  - the gallery, the contact form, the palette and the terminal

  Shiki highlighting runs only on the server, cached with `"use cache"`.

- **Routing and dynamic pages:** each folder in `src/app` is a route. `projects/[slug]/page.tsx` uses `generateStaticParams()` to prerender a page for every project in `src/data/projects.ts`, so adding a project adds its case study. Unknown slugs get a real 404 status from `src/proxy.ts`.
- **Explorer state:** the server renders every tab and panel. A small client component (`ExplorerTabs`) only tracks which one is selected. Hidden panels stay in place but are `inert`, so switching is instant and doesn't shift the layout. The tab pattern uses a roving tabindex for keyboard support.
- **Theme persistence:** next-themes stores the choice in `localStorage` under `ibz-theme`. It also adds the `dark` or `light` class to `<html>` with a tiny inline script before the first paint, so there's no flash. Styles switch through CSS variables and the `light:` Tailwind variant, never JavaScript checks.
- **Contact form:** React Hook Form validates with the Zod schema in `src/lib/contact-schema.ts`. The form then POSTs JSON to `/api/contact`, and the route validates again with the same schema. It also checks the origin and body size, rate-limits, and sends a plain-text email with Resend. If Resend isn't configured, the route returns 503 and the form shows the LinkedIn fallback.
- **Animation:** CSS handles most of it. The hero entrance is a keyframe animation, and section reveals are a scroll-driven CSS animation (`.reveal`), so content is never hidden if JavaScript or the feature is missing. Motion animates only the palette and terminal opening and closing. `prefers-reduced-motion` removes movement everywhere.
- **Tests:** pure logic gets unit tests and interactive components get component tests, both with Vitest. Playwright covers the user flows and accessibility in a real browser against the production build.

## Updating content

All personal content lives in typed files in [`src/data`](src/data). Components never hard-code it, so TypeScript flags mistakes and the site updates everywhere at once.

### Profile, bio and contact text

Edit [`src/data/profile.ts`](src/data/profile.ts), which holds the name, rotating descriptors, intro, bio paragraphs, approach items, music note, contact intro, footer line and the `about-me.ts` code object. Social links are in [`src/data/socials.ts`](src/data/socials.ts). To show a contact email, set `site.contact.email` in [`src/config/site.ts`](src/config/site.ts).

### Adding a project

1. Add an entry to the `projects` array in [`src/data/projects.ts`](src/data/projects.ts). The `Project` type in [`src/types/content.ts`](src/types/content.ts) lists every field. Give it a unique `slug`; the build fails on duplicates.
2. That's it. The project appears in the explorer, a "Coming soon" slot disappears, and `/projects/<slug>` is generated along with its sitemap entry.

Case study sections only appear when they have content:

| Field                   | Section                  |
| ----------------------- | ------------------------ |
| `description`           | Overview                 |
| `motivation`            | Why I built it           |
| `implementedFeatures`   | What it does             |
| `designDecisions`       | Key decisions            |
| `architecture`          | How it's built           |
| `challenges`            | Challenges and solutions |
| `personalContributions` | My contributions         |
| `aiAssistance`          | How AI was used          |
| `lessonsLearned`        | What I learned           |
| `plannedFeatures`       | What's next              |
| `screenshots`           | Screenshots              |

A homepage Featured Project section exists in `src/components/sections/FeaturedProject.tsx` but is currently not on the page; to bring it back, render `<FeaturedProject />` after `<Hero />` in `src/app/page.tsx`, and it shows the project with `featured: true`. A project with `status: "planned"` is left out of the explorer and gets no page.

The number of explorer slots is `site.minExplorerSlots` (3). The site pads with "Coming soon" slots up to that number.

### Adding screenshots

1. Put the images in `public/images/projects/<slug>/`, as JPG or PNG. For sharp results on large screens, use about 1600px wide or more.
2. List them in the project's `screenshots` with `src`, descriptive `alt` text, the real `width` and `height`, and optionally a `caption`.
3. Tag each one with `theme: "light" | "dark"` and `device: "desktop" | "mobile"`. The preview frame shows the dark desktop shot in the dark theme and the light one in the light theme, while the gallery shows all of them.
4. Set `thumbnail` to the image used in the explorer tab and as the case study's social image.

With no desktop screenshots, the preview shows an intentional "Preview coming soon" placeholder.

### Experience and education

Add roles to [`src/data/experience.ts`](src/data/experience.ts). While the list is empty, the section shows education only, titled "Education". Once it has entries, the heading becomes "Experience & Education" and the layout switches to two columns.

Education is in [`src/data/education.ts`](src/data/education.ts). Dates are optional and can be partial, such as `"2021"` or `"2021-09"`. Leave out anything that isn't confirmed.

### Skills and technologies

[`src/data/skills.ts`](src/data/skills.ts) has two parts. `technologies` lists every technology with its label (and an optional note), and `toolkit` groups them into the rows of the Technologies section.

To add a new technology:

1. Add its id to the `TechId` union in [`src/types/content.ts`](src/types/content.ts).
2. Add it to `technologies`.
3. Add its logo in [`src/components/ui/TechIcon.tsx`](src/components/ui/TechIcon.tsx). Import the icon from `simple-icons` by name, such as `siDocker`. Technologies without a logo fall back to a generic icon.

### The CV

1. Save the PDF as `public/documents/ibrahim-murtaza-cv.pdf`.
2. In [`src/config/site.ts`](src/config/site.ts), set `cv.available: true` and `cv.lastUpdated: "YYYY-MM-DD"`.

The `/cv` page then shows the preview, a download button and an open-in-new-tab link. To replace the CV later, overwrite the file and update `lastUpdated`. Check the PDF doesn't contain anything you wouldn't want public, such as a home address or phone number.

### Terminal commands

Commands live in one registry in [`src/lib/terminal/commands.ts`](src/lib/terminal/commands.ts). Each command is a plain function that returns lines of output: text, links, rows or suggestion buttons. It can also return an effect: clear, theme or navigate. To add a command, add an entry with a `description` and a `run` function. Use `hidden: true` to keep it out of `help`. Keep the rule that nothing is only in the terminal, and that input is never evaluated.

### Changelog and version

Add a release to [`src/data/changelog.ts`](src/data/changelog.ts) with `version`, an ISO `date`, a `title`, and optional `added`, `improved` and `fixed` lists. Only log real changes, starting with `1.0.0` at launch. Keep `site.version` in [`src/config/site.ts`](src/config/site.ts) in step with the latest release; the footer and the terminal's `version` command show it.

## Environment variables and the contact form

All variables are optional. They're documented in [`.env.example`](.env.example):

| Variable               | Used for                                                                                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | The public URL, such as `https://example.com`. Used for canonical URLs, the sitemap, robots and social previews. Canonical tags are only output once it's set. |
| `RESEND_API_KEY`       | Server-only. A Resend API key.                                                                                                                                 |
| `CONTACT_TO_EMAIL`     | Server-only. The inbox that receives messages. It's never shown on the site.                                                                                   |
| `CONTACT_FROM_EMAIL`   | Server-only. The sender, on a domain verified in Resend, such as `Portfolio <contact@yourdomain.com>`.                                                         |

The form sends only when **all three** Resend variables are set. To set it up:

1. Create a [Resend](https://resend.com) account and verify a domain you own, by adding the DNS records Resend gives you.
2. Create an API key with sending access.
3. Set the three variables, in `.env.local` locally or in Vercel's project settings, and restart or redeploy.
4. Send a test message from the site and check that it arrives. Replies go straight to the visitor, because the email's reply-to is their address.

Never commit `.env.local`. The `.gitignore` already excludes `.env*` files, except `.env.example`.

## Deploying to Vercel

Vercel is the company behind Next.js. It builds the site from GitHub and hosts it. Its **Hobby** plan is free, and everything below stays on free plans.

### What's free, and what isn't

| Item                                      | Cost               | Notes                                                                                                                                                                                                                                               |
| ----------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel Hobby plan                         | Free               | Includes 100 GB of data transfer and 1 million function calls a month, far more than a portfolio uses. If a limit is ever reached, Hobby pauses the feature until the period resets; it never bills you, and you can't add usage without upgrading. |
| `*.vercel.app` address                    | Free               | For example `ibz-portfolio.vercel.app`.                                                                                                                                                                                                             |
| Private GitHub repo                       | Free               | Hobby can deploy private repos owned by your personal account (not a GitHub organisation). Commits must be authored by you, the Hobby account's owner.                                                                                              |
| Custom domain (e.g. `ibrahimmurtaza.dev`) | Optional, **paid** | You buy the domain from a registrar, often around £10 a year. Not needed.                                                                                                                                                                           |
| Contact form email (Resend)               | Optional           | Resend's free plan allows 100 emails a day, but it only sends from a domain you own, so it needs a paid domain. Without it, the form shows its LinkedIn fallback and never pretends to send.                                                        |

Don't click **Upgrade to Pro**, start a Pro trial, or add paid add-ons, and the account stays free.

### First deploy (about 10 minutes)

1. Go to [vercel.com/signup](https://vercel.com/signup), choose the **Hobby** plan, and **Continue with GitHub** using your `Ibz909` account.
2. Allow Vercel's GitHub app to access the repository. Choosing **Only select repositories** and picking `Ibz-Portfolio` is enough.
3. On the dashboard, choose **Add New… → Project**, then **Import** next to `Ibz-Portfolio`.
4. Leave everything as detected: framework **Next.js**, root directory `./`, build command `npm run build`. Don't add any environment variables yet.
5. Choose **Deploy**. The build takes a minute or two, then Vercel shows your address, such as `ibz-portfolio.vercel.app`.

The sitemap, robots file, social previews and canonical links use that address automatically, through Vercel's `VERCEL_PROJECT_PRODUCTION_URL` variable. If they still show `localhost`, open **Settings → Environment Variables**, make sure **Enable access to System Environment Variables** is ticked, and redeploy.

### After the first deploy

- Open the site in both themes and on a phone.
- Check `/sitemap.xml` and `/robots.txt` show the real address.
- Try the contact form: it should show the LinkedIn fallback.
- Add a `1.0.0` entry to the changelog in `src/data/changelog.ts`.

### Day to day

- **Every merge to `main` deploys automatically.** Nothing else to do.
- **Every pull request gets a preview link.** Vercel comments it on the PR, so you can check a change before merging. Previews aren't your public address.
- **If a build fails**, the live site keeps the last working version. The build log is under **Deployments** in the dashboard.
- **To roll back**, open **Deployments**, find the last good production deployment and use its **⋯** menu to roll back to it.
- **Environment variables** are under **Settings → Environment Variables**. A change only applies after the next deploy.

### Optional, later

- **Custom domain:** buy one, add it under **Settings → Domains** and follow the DNS instructions. Then set `NEXT_PUBLIC_SITE_URL` to `https://your-domain` and redeploy.
- **Contact form email:** needs a custom domain. Create a free [Resend](https://resend.com) account, verify the domain, then add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (see `.env.example`) and redeploy.

Security headers, including a Content Security Policy, are set in [`next.config.ts`](next.config.ts). If you add third-party scripts, fonts or images, update the CSP there. On preview links, the CSP blocks Vercel's feedback toolbar; that only adds console messages and doesn't affect the site.

## Known limitations

- **Rate limiting is best-effort.** It's kept in memory, and on Vercel each serverless instance has its own memory, so the contact route's limit (5 messages per visitor every 10 minutes) only slows down bursts. It isn't a security boundary.
- **The CSP allows inline scripts.** The site is statically prerendered, and nonces would force every page to render per request. Next.js's bootstrap and next-themes' no-flash script need `'unsafe-inline'`; everything else is limited to the site's own origin.
- **The CV preview is desktop-only.** Phones rarely display inline PDFs, so mobile visitors get the download and open buttons instead.
- **The PencePlot screenshots are 800px wide,** so they look soft on very large screens. Replace them with higher-resolution captures when available.
- **The Open Graph image uses Geist Regular.** `next/og` bundles only that weight, and a bold name would need the Geist Bold font file added to the repo.
- **Email delivery hasn't been tested yet.** The contact route is tested with Resend mocked, but a real send needs the Resend variables configured.
