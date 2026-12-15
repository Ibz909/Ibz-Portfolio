/**
 * The public address: NEXT_PUBLIC_SITE_URL when set (e.g. a custom
 * domain), otherwise the production address Vercel provides at build time
 * (e.g. `ibz-portfolio.vercel.app`, given without the scheme). Unset
 * locally, so local builds never claim a public URL.
 */
const productionUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

/** Site-wide settings. Personal content lives in `src/data`. */
export const site = {
  name: "Ibrahim Murtaza",
  title: "Ibrahim Murtaza — Computer Science Graduate",
  description:
    "Portfolio of Ibrahim Murtaza, a Computer Science graduate focused on front-end development, useful digital products and AI-assisted development.",
  url: productionUrl ?? "http://localhost:3000",
  /** Canonical URLs are only emitted once a public address is known. */
  hasDomain: Boolean(productionUrl),
  version: "0.1.0",
  /** The explorer is padded with "Coming soon" slots up to this many entries. */
  minExplorerSlots: 3,
  /**
   * To add or replace the CV: save the PDF as
   * `public/documents/ibrahim-murtaza-cv.pdf`, set `available: true` and
   * `lastUpdated` (YYYY-MM-DD). Until then /cv shows a LinkedIn fallback.
   */
  cv: {
    label: "View CV",
    description: "Explore my experience, education and skills.",
    available: true,
    path: "/documents/ibrahim-murtaza-cv.pdf",
    lastUpdated: "2026-11-28" as string | undefined,
  },
  contact: {
    /** Shown as an Email link in Contact and the terminal. Also on the CV. */
    email: "iby909@gmail.com" as string | undefined,
  },
} as const;
