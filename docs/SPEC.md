# Ibrahim Murtaza — Personal Developer Portfolio: Specification

> Reference spec for Claude Code. Work phase by phase (§36) and stop after each phase for approval. Hard rules are in `CLAUDE.md`.

## 1. Objective

Act as an experienced senior front-end engineer, full-stack engineer, creative developer and UI/UX designer. Build a production-quality personal developer portfolio for **Ibrahim Murtaza**.

It is for applications to graduate software, front-end, web, junior full-stack and AI-assisted development roles. The site should show technical ability, design awareness, creativity, professional background and how I approach building software. The site is itself a portfolio project.

The audience is recruiters, hiring managers and engineers. Within a short time they should understand who I am, what I can build, which technologies I've used and how to contact me. Usability beats decorative creativity. The site should feel like a carefully designed personal technology product, not a template, an online CV, a gaming site or an AI-generated landing page.

## 2. Repository and setup

- Local folder: `/Users/iby/Projects/Ibz-Portfolio`. GitHub repo: `https://github.com/Ibz909/Ibz-Portfolio.git` (already created by me).
- Inspect the folder and git state first. If git isn't initialised, run `git init` and set `origin` to the repo above (I approve this). Don't change an existing remote.
- Build in the folder root. Preserve `CLAUDE.md`, `docs/` and `design/`. `create-next-app` refuses non-empty folders, so scaffold into a temporary directory and move the files in.
- No commits, pushes or deployments without my permission.

## 3. Technology stack

**Core:** Next.js (App Router), React, TypeScript (strict), Tailwind CSS v4, Node.js. No Vite or React Router for this project.

**UI:** Motion (formerly Framer Motion), Lucide React, Simple Icons (import individual icons), Shiki (server-side), cmdk, next-themes. Prefer native HTML, CSS and browser APIs where they're enough.

**Forms/backend:** React Hook Form where useful, Zod, Next.js Route Handlers, Resend (optional, configured through env).

**Quality:** Vitest, React Testing Library, Playwright, ESLint, Prettier, `tsc`.

**Hosting:** Vercel. Source control is GitHub. The package manager is npm.

Use stable, compatible versions and check official docs where APIs may have changed. Don't install a library when React and CSS can do the job cleanly.

## 4. Confirmed personal information

- Name: Ibrahim Murtaza
- Education: BSc Computer Science graduate, De Montfort University
- GitHub: https://github.com/Ibz909
- LinkedIn: https://www.linkedin.com/in/ibrahim-murtaza-159775218/
- Featured project: Personal Finance Tracker (https://github.com/Ibz909/Finance-Tracker)
- Career interests: front-end development, software development, web applications, AI-assisted development, prompt engineering, future full-stack development, integrating AI into applications.

My CV, employment history, screenshots and professional email will come later.

**Do not invent** employment dates, qualifications, experience levels, job titles, project dates, user or GitHub statistics, testimonials, awards, achievements or unconfirmed skills. Where information is missing, use editable data structures and deliberate fallback states, and don't show unfinished placeholders prominently. The one exception is the "Coming soon" explorer slots in §16.

## 5. Personal background

**Why Computer Science:** an interest in apps and how they're made, curiosity sparked by games and digital products, enjoying creating something of my own, and turning ideas visually into real products.

I enjoy front-end work because it combines visual design, creativity, problem-solving and functionality. I use AI-assisted tools to turn ideas into working software. I'm motivated by building useful things with a real purpose, including tools for myself, friends and family.

**Characteristics:** calm, patient, thoughtful, organised, comfortable with schedules, hands-on (DIY, physically building things), adaptable.

**Professional qualities to present:** Intentional, Hands-on, Adaptable, Organised. Don't exaggerate them.

**Ambition:** to become a versatile developer who combines strong front-end design with full-stack development, AI-assisted engineering and AI integration. Present full-stack, prompt engineering and AI app development as interests and growth areas, not established expertise.

## 6. Design reference

`design/reference.png` is the primary visual reference. Keep its core identity: deep navy background, restrained blue accents, two-tone name (surname in blue), syntax-highlighted `about-me.ts` code window in the hero, a two-column featured project, compact shortcut cards, subtle geometric background details, and a clean hierarchy. The floating dock, explorer layout and footer also come from the image.

### Reference image notes (the written spec overrides the image)

Use the image for layout, palette, typography and component styling only. **Ignore:**

- The "Task Manager (Concept)" and "Portfolio v2 (Concept)" explorer entries. Replace them with the "Project 2 — Coming soon" and "Project 3 — Coming soon" slots (§16).
- The **View CV button in the hero**. The CV is reached through the shortcut card.
- The fixed title "Front-End Developer". Use the rotating, graduate-appropriate descriptors in §11.
- The **play button** and "lo-fi, indie and soft electronic" text on the soundtrack card. See §18.
- The VS Code, Figma, Node.js and "AI Tools" toolkit labels. Use the list in §15.
- The financial figures in the dashboard preview. Until real screenshots arrive, use a deliberate placeholder.
- The nav order. Use `/home /about /projects /experience /contact` to match the scroll order.
- The tight vertical spacing. Use §9 spacing.
- The heavy use of cards and pills. Keep the overall feel but use fewer containers (§7).

The image doesn't show Experience & Education, Contact, the light theme or the mobile layouts. Extend the same visual language to these.

## 7. Design philosophy

The aim is a hybrid of a modern professional portfolio, premium software-product design, subtle developer-workspace touches, editorial layouts, thoughtful interactions and restrained futurism. Take inspiration from the quality of Linear, Vercel and modern dev tools, but don't copy their branding or layouts.

**Avoid:** cartoon avatars, AI portraits, gaming backgrounds, excess neon, gradients or glassmorphism, repetitive bento grids, lots of identical cards, too many rounded containers or pills, badges everywhere, generic marketing copy, fake statistics or availability indicators, dashboard clutter, random floating objects, big illustrations, excessive animation, and making every section look like a code editor.

Use creative interactions selectively. The site must be understandable to people without a technical background.

## 8. Visual identity and design system

### Dark theme (default). Starting tokens, not mandatory values

| Token | Value |
|---|---|
| Main background | `#0B1322` |
| Deep background | `#080F1B` |
| Secondary background | `#101A2A` |
| Elevated surface | `#142034` |
| Primary accent | `#3B82F6` |
| Secondary accent | `#60A5FA` |
| Soft highlight | `#93C5FD` |
| Primary text | `#F1F5F9` |
| Secondary text | `#A4B1C4` |
| Muted text | `#7C8DA5` |
| Border | `#29394F` |
| Success | `#34D399` |
| Error | `#F87171` |

Use blue for primary actions, active nav, selected states, important links, focus rings, small accents and highlighted type. Not everything should glow. Background geometry, grids and soft lighting stay subtle.

### Light theme

Design it properly rather than inverting the dark theme: off-white backgrounds, neutral grey surfaces, refined blue, appropriate shadows, readable dark text, and the same hierarchy. Persist the user's preference, avoid a flash of the wrong theme on load, and check contrast in both themes.

### Typography

Use Geist or Inter for the interface, and Geist Mono or JetBrains Mono only for nav routes, code, terminal, technical labels, section identifiers and keyboard shortcuts. Never use monospace for body text. Create distinction through hierarchy and spacing, not decoration.

### Tokens

Centralise colours, surfaces, type, spacing, borders, shadows, radii, durations, easing, content widths and focus styles, and use them consistently.

## 9. Homepage layout

The homepage is a scrollable sequence of composed sections, backed by separate pages for detail. It shouldn't be one dense screen or a dashboard.

**Order:**

1. Floating dock
2. Hero
3. Featured project
4. GitHub/LinkedIn/CV cards
5. About
6. Technologies
7. Project Explorer
8. Experience & Education
9. Contact
10. Footer

Weave in small personal details, but don't add a hobbies section.

**Spacing (starting values):** section padding of about 72–112px on desktop and 40–64px on mobile, a maximum content width of about 1200–1360px, and responsive gutters. Don't force full-viewport sections or stretch for the sake of it. Separate sections with negative space, subtle dividers, slight changes in tone, clear headings and restrained entrance animation.

Identity, featured project and professional links must appear early.

## 10. Floating navigation dock

- **Appearance:** centred and floating with a small top margin, the same max width as the content, moderate radius, a subtle border, a slightly lighter navy surface and a restrained shadow. It should be compact, not a full-width header.
- **Left:** an original SVG "IM" monogram, "Ibrahim Murtaza", and `~/portfolio` in mono.
- **Links (mono, readable):** `/home` (top), `/about`, `/projects` (explorer), `/experience`, `/contact`.
  - Smooth-scroll to anchors, and from other pages return to the right homepage section.
  - Track the active section with IntersectionObserver.
  - Use scroll-margin so the dock never covers headings.
- **Right:** a command palette button (⌘K / Ctrl K), a terminal button (`>_`) and a theme toggle. All three must work and have accessible labels and tooltips. GitHub, LinkedIn and CV live in the shortcut cards, not the dock.
- **Sticky:** stays near the top. It may become slightly more compact on scroll, without distracting motion.
- **Mobile:** monogram, an accessible menu trigger, theme toggle and the essential links, with the terminal and palette optional. Don't cram the desktop labels into one row.

## 11. Hero

Two columns on desktop, following the reference.

**Left:**

- A small blue "Hello, I'm" label
- **Ibrahim Murtaza**, with the surname in blue
- Rotating descriptors: Computer Science Graduate · Aspiring Software Developer · Front-End Development Enthusiast · AI-Assisted Development Enthusiast. Rotate subtly, with no layout shift, and respect reduced motion.
- A short intro, which can be refined but should stay authentic: *"Building thoughtful digital experiences through modern front-end development, practical problem-solving and AI-assisted software development."*
- One primary button, **View projects →** (renamed from "Explore My Work"), which smooth-scrolls to the **Project Explorer**. No View CV button here.

**Right:** a syntax-highlighted `about-me.ts` window with header dots, line numbers and fine borders. Keep it modestly sized, with valid, accurate code. For example:

```typescript
const me = {
  role: "Computer Science Graduate",
  focus: [
    "Front-End Development",
    "Useful Digital Products",
    "AI-Assisted Development"
  ],
  mindset: "Build, learn and improve."
};
```

Everything in the code window must also appear in accessible text. No photo or avatar.

## 12. Featured project

Personal Finance Tracker, in two spacious columns.

- **Left:** a "Featured Project" label, the title, a concise description, technology tags with logos (React, TypeScript, Tailwind CSS, Vite, local storage), and **View Project →**, which opens the case study page rather than GitHub.
- **Right:** a large app screenshot in a subtle application frame, without heavy perspective. Until I supply real screenshots, use a deliberate placeholder. Don't fake a screenshot.

**Purpose:** helping users manage personal finances through a clean, intuitive interface.

**Possible features:** income and expense tracking, transactions, categories, budgets, savings goals, recurring payments, charts, export and themes. **Verify these against the repo** (clone it or read its README) before calling any of them implemented. Anything unverified goes in `plannedFeatures`.

## 13. Shortcut cards

Three equal cards in one row on desktop:

| Card | Text | Link |
|---|---|---|
| GitHub | "View my projects and source code." | https://github.com/Ibz909 |
| LinkedIn | "Connect with me professionally." | LinkedIn URL above |
| View CV | "Explore my experience, education and skills." | `/cv` |

Each card is fully clickable and has an icon, an arrow, and hover and focus states. External links open safely in a new tab. On mobile, stack the cards sensibly. No contribution graphs, repo or commit counts, or "Currently building" panels.

## 14. About Me

Use an editorial layout, not another dashboard grid. Heading: "A builder by nature." or "Building with purpose." (the reference's "Building useful, visually engaging software." also works).

**Bio basis**, to be refined so it's concise and not corporate:

> I'm a Computer Science graduate with a passion for creating digital experiences that are both visually engaging and genuinely useful. I'm particularly drawn to front-end development, where creativity, design and technical problem-solving come together. I enjoy taking an idea and turning it into something practical that people can use. I'm exploring AI-assisted development as a way to experiment with new approaches, improve my development process and bring ideas to life. My ambition is to grow into a versatile developer, combining front-end expertise with full-stack development and the integration of AI into modern applications.

**My approach** (subtle icons, as a clean list or light grid rather than heavy cards):

- **Intentional:** think before building; focus on purpose.
- **Hands-on:** learn by creating, experimenting and improving.
- **Adaptable:** adjust when requirements or circumstances change.
- **Organised:** structure, planning and attention to detail.

Mention the degree briefly without repeating the education section.

## 15. Technologies

Heading: "My technical toolkit." Subtext: "Languages, frameworks and tools I use to turn ideas into applications."

| Category | Items |
|---|---|
| Languages | Python, HTML5, CSS3, JavaScript, TypeScript |
| Frameworks & libraries | React, Tailwind CSS |
| Tools | Vite, Git, GitHub |
| AI-assisted development | Claude Code (one line: used to support implementation, experimentation and problem-solving) |
| Currently exploring | Next.js, plus portfolio libraries **only once implemented and understood** |

Only list technologies confirmed here. Keep the data structure easy to edit, and be able to distinguish university, personal-project and exploring technologies.

Use a static, compact, scannable layout with logos and subtle hover. No percentages, proficiency bars, carousels or skill charts.

## 16. Project Explorer (signature feature)

Heading "Project Explorer", subtext "Select a project to explore what I've built." It comes after Technologies.

**Desktop:** two columns.

- **Left panel:** labelled "Select a project". Each item has the full name, an icon or thumbnail, an optional one-line description, a chevron, a clear selected state (soft blue background or border, plus a non-colour cue), hover and visible focus. Use semantic buttons or an accessible tabs pattern. Don't use file extensions, folder trees, tiny text, IDE chrome or hover-only interactions.
- **Right panel:** screenshot, title, description, tech tags and **Learn more →** (opens the case study), plus optional category, source and demo links. Use a subtle fade between projects, with no layout jumps.

**Supplementary controls:** previous/next buttons, a counter (`01 / 03`), optional progress dots and arrow-key navigation. The list stays the primary control.

### Current content: one real project plus two "Coming soon" slots

- Slot 1: Personal Finance Tracker. Duplicating the featured project is accepted for now.
- Slots 2 and 3: **"Project 2 — Coming soon"** and **"Project 3 — Coming soon"**. These are a deliberate, styled state (for example a muted icon, a short "In development, check back soon" line, and a placeholder preview panel). They have no fake titles, tech, screenshots or links, and no Learn more button.
- Generate the slots from data. For example, pad the explorer to a minimum of 3 entries with coming-soon slots, which disappear automatically as real projects are added to `projects.ts`.
- With many projects, the list scrolls internally, the section height stays controlled, and the selected item stays visible.

**Mobile:** use horizontally scrollable tabs or a labelled compact selector, with the full-width preview below plus prev/next. Don't squeeze the sidebar.

Learn more goes straight to the case study, with no intermediate modals.

## 17. Project case study pages

Use the route `/projects/[slug]` (for example `/projects/personal-finance-tracker`), statically generated from `projects.ts`.

**Optional, data-driven sections**, hidden when empty:

- Back link
- Title and summary
- Hero screenshot
- Tech stack
- Repo and demo links
- Motivation and the problem it addresses
- Implemented features
- UX and design decisions
- Architecture
- Challenges and solutions
- Personal contributions
- Lessons learned
- AI-assisted development process
- Future improvements
- Screenshot gallery

Don't invent challenges or contributions.

**AI transparency section:** explain how requirements were set, how designs were refined, how AI assisted implementation, how code was reviewed and tested, which decisions I made, and what I learned. Don't imply that AI-generated code was written independently by me, and don't present AI as a substitute for understanding.

**Gallery:** alt text, captions, responsive layout, an optional full-screen view and keyboard navigation. Use native code where possible.

## 18. Music and personal interests

My interests are music (hip hop, UK rap), gaming, Lego and building things, cars and DIY. Don't create hobby sections, use images of rappers, games, cars or Lego, or use copyrighted assets.

**Music:** no Spotify integration, auth, listening data, playback controls or autoplay. Optionally add one small static detail near About or in the footer, with a headphone or small equaliser icon. For example: *"Good code. Good music. Usually building with hip hop or UK rap in the background."* Keep it minimal and don't style it like Spotify.

Reflect other interests indirectly: modular, well-assembled interfaces, precise interactions and an occasional tasteful Easter egg. Leave anything out that feels childish.

## 19. Terminal

The terminal opens from the dock's `>_` button as an accessible drawer or modal, not a homepage section. The prompt is `visitor@ibz909:~$`.

**Commands:** `help`, `about`, `whoami`, `projects`, `skills`, `experience`, `education`, `github`, `linkedin`, `cv`, `contact`, `theme`, `clear`, `history`, `version`, `changelog`, plus at most a couple of tasteful hidden ones (for example `music`, `sudo`).

**Behaviour:** parsing, history with up and down arrows, case-insensitive input, clear unknown-command messages, clickable suggestions, auto-scroll and optional tab completion. Commands come from a central registry. Never run shell commands, JS or `eval`. Treat input as untrusted. Nothing essential should be available only in the terminal.

## 20. Command palette

Use cmdk. It opens with ⌘K or Ctrl K (without hijacking text inputs), closes with Esc, and also opens from the dock button.

**Actions:** go to each homepage section, open each real project, GitHub, LinkedIn, CV, toggle theme, open terminal, changelog.

**Behaviour:** search, groups, icons, keyboard navigation, Enter to run, focus trap and restore, accessible modal behaviour, and mobile-friendly.

## 21. Experience and education

Use a clean timeline or editorial layout.

- **Experience entry fields:** organisation, role, type, location, dates, description, responsibilities, achievements, tech.
- **Education entry fields:** institution, degree, subject, dates, modules or achievements, extra info.

**Current state:** experience details come later. Until then, the section shows **education only** (BSc Computer Science, De Montfort University; omit dates until I give them), with no empty job entries. When entries are added to `experience.ts` they appear automatically, and long descriptions expand. The nav label stays `/experience`. The section should complement the CV, not duplicate it.

## 22. CV page

The route is `/cv`. The file goes at `public/documents/ibrahim-murtaza-cv.pdf`, and availability is controlled by central config.

- **When the CV is available:** preview, download, open in a new tab, optional last-updated date, responsive view and accessible alternatives.
- **Before then:** a professional fallback with a LinkedIn link, and no broken viewer or download button.

Don't expose private information. Document how to add or replace the CV.

## 23. Contact

Heading "Let's connect." Include approachable copy, LinkedIn, GitHub, my email (when supplied) and a contact form.

**Form:** name, email, subject and message fields, with semantic markup and labels. Validate with Zod on both client and server, set length limits, show clear errors, loading, success and failure states, prevent double-submits, and add a honeypot field. Rate limiting is best-effort in memory, documented as limited on serverless; don't add paid services.

It posts to `/api/contact`, which uses Resend. Keep secrets server-only and document them in `.env.example` (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`). If these aren't configured, the form shows an honest fallback pointing to LinkedIn. Never simulate success. The rest of the site must work without any paid service.

## 24. Footer

The footer is compact. It contains the monogram and name, a short line (for example "Designed with purpose. Built with curiosity."), nav links, GitHub, LinkedIn, CV, changelog, copyright and an optional version number. The music detail can go here, and it has no play button. No promotional tone and no rows of cards.

## 25. Changelog

The route is `/changelog`. Data comes from `changelog.ts` (version, date, title, added, improved, fixed). Show only real changes: start with v1.0.0 when the site launches, and don't invent history. It's linked discreetly from the footer and terminal.

## 26. Routes

`/` · `/projects/[slug]` · `/cv` · `/changelog` · custom `not-found`. There's no `/projects` index yet, but keep the architecture open to adding one. Homepage sections use anchors. Deep links and browser history must work, and each route has its own metadata.

## 27. Content architecture

Content lives in typed files under `src/data/`: `profile.ts`, `projects.ts`, `skills.ts`, `experience.ts`, `education.ts`, `socials.ts`, `changelog.ts`, `site.ts`. Adding a project or editing my bio must never require touching components.

```typescript
type ProjectStatus = "completed" | "in-development" | "planned" | "archived";

interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  repositoryUrl?: string;
  liveDemoUrl?: string;
  thumbnail?: string;
  screenshots?: ProjectScreenshot[];
  motivation?: string;
  implementedFeatures?: string[];
  plannedFeatures?: string[];
  architecture?: string;
  designDecisions?: string[];
  challenges?: ProjectChallenge[];
  personalContributions?: string[];
  aiAssistance?: string;
  lessonsLearned?: string[];
}
```

Define the supporting types, enforce unique ids and slugs, and handle every optional field gracefully. The "Coming soon" slots aren't `Project` entries. They're derived in the explorer, for example from a `MIN_EXPLORER_SLOTS = 3` setting in `site.ts`.

## 28. Structure and architecture

Suggested layout (adapt as justified, and don't create empty folders):

```text
public/{documents,images/projects,icons}
src/app/{layout.tsx,page.tsx,not-found.tsx,globals.css,sitemap.ts,robots.ts}
src/app/api/contact/route.ts
src/app/projects/[slug]/page.tsx
src/app/cv/page.tsx
src/app/changelog/page.tsx
src/components/{layout,navigation,sections,projects,terminal,command-palette,contact,ui}
src/{data,hooks,lib,config,providers,types}
tests/e2e/
```

Use server components by default and client components only for interaction. Keep content, UI and logic separate, with focused components, sensible hooks and minimal global state. No Redux and no database.

## 29. Animation

Use moderate, polished animation: hero entrance, rotating descriptors, smooth anchors, active-nav indicator, explorer transitions, image hover, palette and terminal open and close, theme switch, and restrained section reveals. Prefer opacity and transform, and use Motion selectively.

No loading screens, scroll hijacking, autoplay sound or aggressive parallax. Animation never delays interaction. Respect `prefers-reduced-motion`, and make sure the site works fully without animation.

## 30. Responsive design

Design deliberately for mobile, tablet, laptop, desktop and large screens. Check at 320, 375, 390, 768, 1024, 1440 and 1920px. There should be no horizontal scroll, and typography, spacing, touch targets, the code window, the explorer, the CV viewer and forms should all work at each size. Mobile gets its own layouts, not compressed desktop ones, and the dock must stay small on mobile.

## 31. Accessibility

Target WCAG 2.2 AA:

- Semantic HTML, logical headings, landmarks and a skip link
- Visible focus, alt text and enough contrast
- Accessible forms and errors
- Keyboard-operable dialogs with correct focus management
- Accessible project selection that doesn't rely on colour alone
- Reduced motion and adequate touch targets
- ARIA only where needed

Visitors shouldn't need programming knowledge, the terminal or the palette to reach anything essential.

## 32. Performance and SEO

Use server components, static generation, `next/image` with reserved dimensions, `next/font`, lazy loading and minimal client JS. Don't load heavy dependencies for decoration. Aim for Lighthouse 90+ and report measured results only.

**SEO:** titles, descriptions, Open Graph, a social preview image, favicon, sitemap, robots, canonical URLs (once there's a domain), Person structured data and per-project metadata. No private information in metadata.

## 33. Security and privacy

- No committed or exposed secrets
- Validate and safely render input, with no unsafe HTML injection and no command execution
- Safe external links, minimal data collection and no tracking
- Sensible security headers

No Spotify, GitHub tokens, chatbot, auth or accounts. The repo must be safe to make public.

## 34. Future AI integration

Keep the architecture open to a future grounded portfolio assistant, but **don't build it now**: no LLM SDK, no API keys, no AI costs, and nothing described as AI-powered when it isn't.

## 35. Testing

Keep testing focused. Don't over-test decorative behaviour.

- **Unit:** terminal command parsing (including unknown commands), contact schema validation, project data utilities (slug uniqueness, coming-soon padding), navigation helpers.
- **Component:** project explorer (one real project plus coming-soon slots, and multiple projects through test fixtures), theme toggle, terminal, command palette, contact form, CV fallback.
- **E2E (Playwright), about 6 core flows:** homepage loads and section nav works; the featured project opens its case study; explorer selection works; theme switch persists; the palette and terminal open, run and close; the contact form validates and shows the unconfigured fallback; plus a mobile navigation smoke test and a 404 check.

Run typecheck, lint, tests and the production build. Never report results you didn't actually get.

## 36. Phases — stop after each one and wait for approval

1. **Inspection and plan.** Inspect the folder, git and the reference image. Confirm the stack and versions, the token plan, component architecture and content models. Try to read the Finance-Tracker repo to verify its features. List the missing content needed from me. Produce a concise plan. *No scaffolding yet.*
2. **Foundation and visual direction.** Scaffold Next.js, TS, Tailwind and the tooling. Set up the theme system, global layout, tokens and typography, the data files, the floating dock, and the hero with the code window. *I review the visual identity here.*
3. **Upper homepage.** Featured project, shortcut cards, responsive spacing, hero refinement, and the first-screen recruiter experience.
4. **Expanded homepage.** About, Technologies, Project Explorer (with coming-soon slots), Experience & Education, Contact UI, footer.
5. **Pages.** Case study, CV, changelog, 404 and metadata.
6. **Interactive features.** Terminal, command palette, theme refinement, a few Easter eggs, animation, and the contact backend.
7. **Design refinement.** Hierarchy, type, alignment, spacing, responsiveness, accessibility, clutter, generic-AI patterns, and consistency between themes. *Don't use Impeccable or design-review plugins unless I ask.*
8. **Validation.** Typecheck, lint, tests, e2e and build; desktop and mobile checks; accessibility, security and performance reviews; and fixes.
9. **Docs and deploy prep.** README, env docs, how-to-update guides, Vercel instructions. No deployment without permission.

## 37. Working rules and token efficiency

Inspect before editing, preserve working code, and don't rewrite unrelated files. Use strict TS with no `any` and no silenced errors. Keep components maintainable and names meaningful, and avoid unnecessary dependencies.

Don't re-read the whole repo, rewrite entire files without need, run expensive validation repeatedly or paste large code into chat. Use targeted tests during development and full validation at the end of each phase. Keep `CLAUDE.md` up to date with any new conventions, and keep it concise.

## 38. Learning

I'm using this project to learn. Keep the code understandable to a CS graduate and avoid overengineering. In phase summaries, briefly explain the decisions that matter:

- Why Next.js
- Server vs client components
- How routing works and how data becomes dynamic pages
- How the explorer manages its state
- How theme persistence works
- How the contact form talks to the backend
- How animation is done
- How tests are organised

Note any significant trade-offs.

## 39. Deliverables

A working app, plus a README covering:

- Overview, stack, features and design direction
- Setup, development, build and test
- Architecture and folder structure
- Environment variables and contact form setup
- Adding projects, screenshots, experience, skills, the CV, terminal commands and changelog entries
- Deploying to Vercel
- Known limitations

Document the real commands, and include a `.gitignore` and `.env.example`. A fresh clone should run after `npm install`.

## 40. Acceptance criteria (summary)

- **Visual:** follows the reference (with the §6 notes), has a distinctive identity, generous spacing, polished light and dark themes, no avatar, and no generic AI look.
- **Navigation:** the dock, anchors, active state, mobile menu, deep links and return navigation all work.
- **Projects:** Finance Tracker is shown accurately, the case study is data-driven, the explorer works with real projects and coming-soon slots, and projects are added in one place.
- **Professional:** links work, the CV page handles both states, the content is authentic, technologies are accurate, and experience and education handle missing data.
- **Interactive:** the theme persists, the palette and terminal work, keyboard and reduced-motion support are in place, there's no exposure of listening data, and the contact form is honest.
- **Engineering:** typecheck, lint, tests and build pass, there are no exposed secrets, dependencies are minimal, and the site is ready for Vercel. No unauthorised deployment.

## 41. Final report (after phase 9)

Cover: what was built, the design and technical decisions, the architecture, completed features, tests actually run, build results, known issues, remaining configuration, and how to run, add projects, upload the CV, update information and deploy. Separate what's done from what still needs input.

## 42. Intent

The site should feel professional, personal, modern, thoughtful, distinctive, technically credible and easy to explore. Its creativity should come from interactions, typography and careful UX. The explorer, floating dock and subtle code details give it its identity. Never trade usability for looking technical. Don't reintroduce avatars, GitHub statistics, Currently Building panels or live Spotify.
