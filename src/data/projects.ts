import type { Project } from "@/types/content";

/**
 * Real projects only. The explorer pads itself with "Coming soon" slots
 * (see `getExplorerSlots`), so never add placeholder entries here.
 */
export const projects: Project[] = [
  {
    id: "penceplot",
    slug: "penceplot",
    title: "PencePlot",
    summary:
      "A private personal finance tracker for budgets, recurring payments, savings goals and spending insights, with an AI demo on Cloudflare Workers that never sees your own data.",
    description:
      "PencePlot records income and spending in GBP, tracks budgets and savings goals, and points out what stands out in your spending. Your own data stays in your browser, with no account and no tracking. Demo mode adds AI explanations and a simulated bank, on fictional data only.",
    category: "Personal finance tracker",
    technologies: [
      "react",
      "typescript",
      "tailwindcss",
      "vite",
      "hono",
      "cloudflare-workers",
      "local-storage",
    ],
    status: "completed",
    featured: true,
    repositoryUrl: "https://github.com/Ibz909/PencePlot",
    liveDemoUrl: "https://ibz909.github.io/PencePlot/",
    thumbnail: "/images/projects/penceplot/overview-light.jpg",
    // The app's own favicon, from the repository.
    icon: "/images/projects/penceplot/icon.svg",
    // Real screenshots from the repository (Dec 2026). They show the live
    // site's demo mode, which uses clearly labelled fictional data.
    screenshots: [
      {
        src: "/images/projects/penceplot/overview-light.jpg",
        alt: "PencePlot's Overview in the light theme: net cash flow for November 2026, income, expenses and savings rate, and a Worth a look list flagging a clothes purchase at 1.9 times the usual amount and new spending on education",
        width: 800,
        height: 500,
        caption: "Overview, light theme",
        theme: "light",
        device: "desktop",
      },
      {
        src: "/images/projects/penceplot/insights-dark.jpg",
        alt: "Worth a look in the dark theme, with Why? opened on a £129 clothes purchase: an AI explanation that the usual amount is £67, the middle of four earlier payments, above a table of those payments",
        width: 800,
        height: 500,
        caption: "Worth a look, with an AI explanation",
        theme: "dark",
        device: "desktop",
      },
      {
        src: "/images/projects/penceplot/ask-dark.jpg",
        alt: "The Ask panel in the dark theme, answering how spending by category changed between October and November 2026, with a table of each month's spending by category",
        width: 800,
        height: 500,
        caption: "Ask, answered with the figures behind it",
        theme: "dark",
        device: "desktop",
      },
      {
        src: "/images/projects/penceplot/recurring-mobile.jpg",
        alt: "PencePlot's Recurring page on a phone: a December 2026 calendar marking money in and out, with 1 December selected showing the monthly salary and rent as paid",
        width: 780,
        height: 1688,
        caption: "Recurring payments on mobile",
        theme: "light",
        device: "mobile",
      },
    ],
    // From the repository's README and docs/PROJECT_OVERVIEW.md (Dec 2026).
    motivation:
      'People want a quick, trustworthy answer to "how am I doing this month?" without handing their bank data to another company. Budgeting apps that connect to your bank keep your history on their servers, while spreadsheets keep data private but leave all the work and the formula mistakes to you. PencePlot keeps data in the browser, does exact maths in whole pence, explains figures in plain English, and only uses AI where every figure it states is checked.',
    implementedFeatures: [
      "Income, expenses, refunds and transfers, with search, filters and sorting kept in the URL",
      "A monthly overview of net cash flow, income, expenses, savings rate and what's left of the budget",
      "An overall monthly budget with a daily allowance, plus a limit for each category",
      "Recurring payments on a calendar, added on their due date even if the app was closed",
      "Savings goals with deposits, withdrawals and how much to save each month",
      "Analytics charts, each with a written summary and a table of the exact figures",
      "Worth a look: unusual transactions and changed categories, each with a Why? that shows the comparison",
      "Regular payments found in your history and offered as recurring items",
      "CSV import with a preview and column matching, CSV export, and full backup and restore",
      "Demo mode with AI summaries, plain-English questions, a form filled in from a typed description and a simulated bank",
      "Light, dark and system themes, keyboard support throughout and layouts from 320px wide",
    ],
    architecture:
      "The app is React and TypeScript on GitHub Pages. All data lives in one React context, every change goes through a pure, tested reducer, and totals are calculated from the records rather than stored. Your own data is saved to localStorage through a DataRepository interface. Demo mode talks to a Hono API on Cloudflare Workers, with Workers AI and a Durable Object for limits and the simulated bank. One finance engine, written as pure TypeScript, runs in both the browser and the Worker, so the AI is grounded in exactly the figures the app shows.",
    designDecisions: [
      "Money is stored as integer pence, and typed amounts are parsed from their digits, so sums are always exact",
      "Dates are calendar strings read in local time, so a payment never shifts to another day across timezones",
      "Recurring dates are counted from the start date, so a payment on 31 January falls on 28 February and then 31 March",
      "The app does the maths and the AI only describes it: every number in an answer must match a figure the app gave it",
      "The AI's Ask feature can only call read-only lookups, and questions asking for financial advice are answered by a rule before any model call",
      "Zod schemas describe every API request and response, and the app rejects any reply that doesn't match",
      "The API runs on Cloudflare's free plan with no payment method, so going past a limit fails rather than costs money",
      "Stored data is versioned and upgraded by tested migrations, and CSV exports guard against spreadsheet formula injection",
    ],
    challenges: [
      {
        challenge:
          "The free Workers plan allows 10 ms of CPU per request, but first requests measured 11 to 24 ms.",
        solution:
          "The Worker now warms up its main paths while it starts. Most live requests use 1 to 5 ms, and the remaining cost of a new AI summary is recorded as an accepted risk.",
      },
      {
        challenge:
          "Language models write fluent explanations but get arithmetic wrong and can drift into financial advice.",
        solution:
          "A pure, tested finance engine calculates every figure. The model only describes those figures, each number it states is checked, and anything that fails is replaced by the app's own wording.",
      },
    ],
    personalContributions: [
      "Set the product direction and scope, and made every privacy and cost decision",
      "Planned each stage and approved it before building, across 80 pull requests in about three weeks",
      "Reviewed each change, and checked it in a browser with fictional data before merging",
    ],
    aiAssistance:
      "Most of the code was written with Claude Code, an AI coding assistant, through a plan, approve and test process for every pull request. Inside the app, AI is used only in demo mode, on fictional data, and its answers are labelled as AI and checked against the app's own figures.",
    plannedFeatures: [
      "Connect real bank accounts through UK Open Banking",
      "Several accounts, such as current, savings and credit card",
      "Rules that categorise transactions automatically",
      "A cash-flow forecast to the end of the month",
      "Install as an app and work offline",
      "AI on your own data, only if you opt in",
    ],
  },
  {
    id: "timebyglobe",
    slug: "timebyglobe",
    title: "TimeByGlobe",
    summary:
      "An interactive historical atlas for exploring world history by place and time, on a 3D globe or a 2D map with a timeline.",
    description:
      'TimeByGlobe is an educational, read-only atlas of world history. You can move through time, filter events by period, category and place, and open a page for each event or country. The live site is a public preview: its 433 events are imported from Wikidata and labelled "Unverified" until they are reviewed.',
    category: "Interactive historical atlas",
    technologies: [
      "react",
      "typescript",
      "tailwindcss",
      "vite",
      "maplibre",
      "python",
      "fastapi",
      "postgresql",
    ],
    status: "in-development",
    featured: false,
    repositoryUrl: "https://github.com/Ibz909/History-Globe",
    liveDemoUrl: "https://ibz909.github.io/History-Globe/",
    thumbnail: "/images/projects/timebyglobe/explorer-globe.jpg",
    // The app's own icon, from the repository (frontend/public/icon-192.png).
    icon: "/images/projects/timebyglobe/icon.png",
    // Real screenshots from the repository (Dec 2026). Map and image
    // credits are visible in each one.
    screenshots: [
      {
        src: "/images/projects/timebyglobe/explorer-globe.jpg",
        alt: "TimeByGlobe's explorer on the 3D globe, filtered to 1000 to 1100 CE, with the Battle of Hastings selected and its date, place and a Bayeux Tapestry image in the side panel, above a timeline",
        width: 1200,
        height: 750,
        caption: "Explorer on the 3D globe",
        theme: "light",
        device: "desktop",
      },
      {
        src: "/images/projects/timebyglobe/explorer-borders.jpg",
        alt: "TimeByGlobe's 2D map with historical borders around 1066 CE, showing states such as the Holy Roman Empire and the Fatimid Caliphate, with clustered event markers",
        width: 1200,
        height: 750,
        caption: "Historical borders on the 2D map",
        theme: "light",
        device: "desktop",
      },
      {
        src: "/images/projects/timebyglobe/mobile.jpg",
        alt: "TimeByGlobe on a phone: the 3D globe with event markers, and a bottom sheet showing the Battle of Hastings with playback controls and a timeline",
        width: 720,
        height: 1465,
        caption: "Explorer on a phone",
        theme: "light",
        device: "mobile",
      },
    ],
    // From the repository's README (Dec 2026).
    motivation:
      "TimeByGlobe rebuilds a project from my Computer Science degree as a modern, accessible web app. The aim is to answer, for any event, what happened, where and when, and how it relates to other events and places, with the map at the centre of everything.",
    implementedFeatures: [
      "A 3D globe and a flat 2D map, switched without losing the view",
      "A zoomable timeline from prehistory to today, with playback during a period or cumulatively",
      "BCE and CE dates handled correctly, with no year 0",
      "Filters by period, custom date range, category, continent and country, plus typo-tolerant search",
      "A page for each event, with its date, calendar, place, the states involved, a credited image, sources and related events",
      "An optional layer of historical borders and ancient places around the selected year",
      "An events list grouped by period and century, with the same filters as the map",
      "Six curated collections and guided journeys, such as the Roman world and the Crusades",
      "Filters, time range, selection and projection kept in the URL, so any view can be shared",
      "Keyboard use throughout, a phone layout with a bottom sheet, and reduced motion respected",
    ],
    architecture:
      "A Python pipeline fetches a curated list of Wikidata items into a committed seed file. A FastAPI and PostGIS backend imports and serves that data, and for the public site its answers are exported to static JSON, so the browser does the filtering and search itself and the site runs on free static hosting. The map is MapLibre GL JS with self-hosted PMTiles built from Natural Earth, Cliopatria and Pleiades, so no tile service or API key is needed.",
    designDecisions: [
      "Events come from a curated list of Wikidata items, never from broad queries, and requests are rate-limited and cached",
      "A parity test shows that browser search and filters return the same results as the database",
      "Event facts come from Wikidata, never from AI; drafted summaries are labelled as AI-drafted and cite their sources",
      "Every image is credited with its creator, licence and source, and code libraries are checked for permissive licences",
      "No accounts, trackers, ads or cookies",
      "End-to-end tests with axe accessibility checks run on every page at desktop and phone sizes, then again against the live site",
    ],
    aiAssistance:
      "Built with Claude Code in phases, each planned and approved before building. In the content, event facts never come from AI. Event summaries are drafted with AI from cited sources, labelled as AI-drafted, and only marked as verified by the editor.",
    plannedFeatures: [
      "Review the drafted summaries and add more in small batches",
      "Introductions for the collections",
      "Coordinates for events that aren't on the map yet, and more events from the Americas before 1500",
      "A plain-English search that needs no AI",
    ],
  },
  {
    id: "portfolio",
    slug: "portfolio",
    title: "This portfolio",
    summary:
      "The site you're on: a fast, accessible developer portfolio with a project explorer, case studies, a command palette and a small terminal, built with Next.js and TypeScript.",
    description:
      "A personal portfolio built as a product in its own right. It has dark and light themes, a project explorer, a case study page for each project, a command palette, a terminal and contact options that always work. It's hosted on Vercel and redeploys automatically from GitHub, and the code is public.",
    category: "Developer portfolio",
    technologies: ["nextjs", "react", "typescript", "tailwindcss"],
    status: "in-development",
    featured: false,
    repositoryUrl: "https://github.com/Ibz909/Ibz-Portfolio",
    liveDemoUrl: "https://ibz-portfolio.vercel.app",
    thumbnail: "/images/projects/portfolio/home-dark.jpg",
    // The site's own favicon (src/app/icon.svg).
    icon: "/images/projects/portfolio/icon.svg",
    // Real screenshots of this site, captured from a local production build.
    screenshots: [
      {
        src: "/images/projects/portfolio/home-dark.jpg",
        alt: "The portfolio's homepage in the dark theme: the floating dock, the hero with an about-me.ts code window, and GitHub, LinkedIn and CV shortcut cards",
        width: 1200,
        height: 750,
        caption: "Homepage, dark theme",
        theme: "dark",
        device: "desktop",
      },
      {
        src: "/images/projects/portfolio/home-light.jpg",
        alt: "The same homepage in the light theme, with a pale background, dark text and the code window kept dark",
        width: 1200,
        height: 750,
        caption: "Homepage, light theme",
        theme: "light",
        device: "desktop",
      },
      {
        src: "/images/projects/portfolio/terminal-dark.jpg",
        alt: "The terminal open over the homepage, listing commands such as about, projects, skills, experience, cv and theme",
        width: 1200,
        height: 750,
        caption: "The terminal after running help",
        theme: "dark",
        device: "desktop",
      },
      {
        src: "/images/projects/portfolio/mobile-dark.jpg",
        alt: "The homepage on a phone in the dark theme, with the compact dock, the hero and the code window",
        width: 720,
        height: 1558,
        caption: "Homepage on a phone",
        theme: "dark",
        device: "mobile",
      },
    ],
    motivation:
      "I wanted one place where recruiters, hiring managers and engineers can quickly see who I am, what I can build, which technologies I've used and how to reach me. The site is itself a portfolio project, so it had to show technical ability and design awareness, and feel like a carefully designed product rather than a template or an online CV.",
    implementedFeatures: [
      "A floating dock with section links that shrinks as you scroll, and a menu on phones",
      "A project explorer that works with the keyboard and swipes, with case study pages built from project data",
      "A command palette (⌘K or Ctrl K) for sections, projects, links and the theme",
      "A terminal with commands such as help, about, projects and skills, plus history and Tab completion",
      "Dark and light themes, remembered between visits with no flash of the wrong theme",
      "Email, LinkedIn and GitHub contact links, plus a message form validated on the client and the server, with a honeypot and rate limiting, that appears once email sending is set up",
      "A CV page with a preview and download, a changelog and a custom 404 page",
      "Per-page metadata, a generated Open Graph image, a sitemap and structured data",
    ],
    architecture:
      "Built with the Next.js App Router, using server components by default and client components only where there's interaction: the dock, explorer, palette, terminal, theme switch and contact form. Personal content lives in typed data files, and design tokens are CSS variables in Tailwind CSS v4, so one set of values switches between the themes. The contact form posts to a route handler that validates with Zod and sends through Resend when it's configured. Code highlighting with Shiki runs on the server, so no highlighter is sent to the browser.",
    designDecisions: [
      "Components never hard-code personal content: adding a project to the data creates its card, case study page and sitemap entry",
      'Empty explorer slots show a clearly labelled "Coming soon" state, generated from data so they disappear as projects are added',
      "The terminal and command palette are shortcuts: everything in them is also on the page",
      "The message form only appears once email sending is set up, so visitors never meet a form that can't send",
      "Sections are revealed with CSS scroll-driven animation, so content is never hidden behind JavaScript, and motion respects reduced-motion settings",
      "A Content Security Policy and security headers in production, and a real 404 for unknown project pages",
      "Built to meet WCAG 2.2 AA, with end-to-end and axe accessibility tests run against a production build",
    ],
    personalContributions: [
      "Wrote the specification: the audience, design direction, page structure and content rules",
      "Supplied all the personal content, from my background and CV to the project details",
      "Reviewed and approved each phase and every change before it was merged",
      "Shaped the design through review, such as the compact dock and the order of the homepage sections",
    ],
    aiAssistance:
      "Built with Claude Code in phases, each planned and approved before the next began. The content rules in the specification keep the AI from inventing anything: every detail on the site comes from me, my CV or my project repositories.",
    plannedFeatures: [
      "Move the site to its own domain",
      "Connect the contact form to email",
      "Add new projects as I build them",
    ],
  },
];
