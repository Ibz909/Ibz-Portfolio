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
      "A private, accessible web app for tracking income and spending, budgets and savings goals, built with React, TypeScript and Tailwind CSS.",
    description:
      "Helps people manage their personal finances through a clean, intuitive interface. Everything stays in the browser: there is no server, no account and no tracking.",
    category: "Personal finance tracker",
    technologies: [
      "react",
      "typescript",
      "tailwindcss",
      "vite",
      "local-storage",
    ],
    status: "completed",
    featured: true,
    repositoryUrl: "https://github.com/Ibz909/Finance-Tracker",
    liveDemoUrl: "https://ibz909.github.io/Finance-Tracker/",
    thumbnail: "/images/projects/penceplot/dashboard-light.jpg",
    // Real screenshots from the repository. They show the app's built-in,
    // clearly labelled fictional demo data.
    screenshots: [
      {
        src: "/images/projects/penceplot/dashboard-light.jpg",
        alt: "PencePlot's Overview page in the light theme, led by net cash flow for the month, with income, expenses, savings rate, a cash flow bar chart beside the monthly budget, and recent activity",
        width: 800,
        height: 500,
        caption: "Overview, light theme",
        theme: "light",
        device: "desktop",
      },
      {
        src: "/images/projects/penceplot/analytics-dark.jpg",
        alt: "PencePlot's Analytics page in the dark theme for the last six months, with income, expenses, net cash flow and average monthly spend, an income versus expenses bar chart and a spending trend line",
        width: 800,
        height: 500,
        caption: "Analytics, dark theme",
        theme: "dark",
        device: "desktop",
      },
      {
        src: "/images/projects/penceplot/budgets-mobile.jpg",
        alt: "PencePlot's Budgets page on a phone in the dark theme, showing the amount available to spend, a ring gauge of the monthly budget used, a nearing limit warning and the daily allowance",
        width: 655,
        height: 1420,
        caption: "Budgets on mobile",
        theme: "dark",
        device: "mobile",
      },
    ],
    // Verified against the repository's code and README (Phase 1).
    implementedFeatures: [
      "Add, edit and delete income and expenses, with search, filters and sorting kept in the URL",
      "Monthly overview of net cash flow, income, expenses and savings rate",
      "An overall monthly budget with a daily allowance, plus per-category limits",
      "Analytics over one, three, six or twelve months, each chart with a written summary and data table",
      "Recurring transactions that catch up on payments due while the app was closed",
      "Savings goals with deposits, withdrawals and a required monthly amount",
      "CSV import with validation and preview, and CSV export",
      "Light, dark and system themes without a flash on load",
      "A demo data switch with clearly labelled fictional data",
      "Money stored as integer pence and versioned local storage with migrations",
    ],
    // From the repository's "How it's built" and accessibility notes.
    architecture:
      "All data lives in a single React context, and every change is validated with Zod and goes through a pure, tested reducer. Totals such as balances, budget progress and savings are calculated from the records rather than stored, so they can't drift out of sync. Components never touch localStorage directly: they use a DataRepository interface, so a server-backed store could replace it without changing the pages.",
    designDecisions: [
      "Money is stored as integer pence, and typed amounts are parsed from their digits, so sums are always exact",
      "Dates are calendar strings read in local time, so a payment never shifts to another day across timezones",
      "Recurring dates are counted from the start date, so a payment on 31 January falls on 28 February and then 31 March",
      "Moving money into a savings goal isn't spending, so it never affects budgets or charts",
      "Stored data is versioned and upgraded by tested migrations, and records are validated one by one so a damaged record never loses the rest",
      "CSV exports guard against spreadsheet formula injection",
      "Budget and goal statuses are written out rather than shown by colour alone, and automated axe-core and contrast checks run in the test suite",
      "Each page, and the charting library, loads the first time it's needed",
    ],
    plannedFeatures: [
      "Optional accounts with sync across devices",
      "Full backup and restore covering all data",
    ],
  },
];
