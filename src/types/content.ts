/**
 * Content models. Every personal detail on the site lives in `src/data/*`
 * and is typed here, so components never hard-code content.
 */

/** Every technology the site can show, used for toolkit items and project tags. */
export type TechId =
  | "python"
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "tailwindcss"
  | "vite"
  | "git"
  | "github"
  | "claude-code"
  | "nextjs"
  | "local-storage"
  | "servicenow"
  | "sharepoint"
  | "azure"
  | "hono"
  | "cloudflare-workers"
  | "maplibre"
  | "fastapi"
  | "postgresql";

/** Where a technology has been used. Only set when confirmed. */
export type TechContext = "university" | "personal-project" | "exploring";

export interface Technology {
  id: TechId;
  label: string;
  /** Optional one-line note, e.g. how an AI tool is used. */
  note?: string;
  contexts?: TechContext[];
}

export interface ToolkitGroup {
  id: string;
  title: string;
  items: TechId[];
}

export type ProjectStatus =
  "completed" | "in-development" | "planned" | "archived";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Which site theme this screenshot suits best, if either. */
  theme?: "light" | "dark";
  device?: "desktop" | "mobile";
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  category: string;
  technologies: TechId[];
  status: ProjectStatus;
  featured: boolean;
  repositoryUrl?: string;
  liveDemoUrl?: string;
  thumbnail?: string;
  /** The project's own app icon, shown in the explorer's project list. */
  icon?: string;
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

/** Partial dates are allowed: "2024" or "2024-09". Omitted dates are not shown. */
export interface DateRange {
  start?: string;
  end?: string | "present";
}

export interface ExperienceEntry {
  id: string;
  organisation: string;
  role: string;
  type?: string;
  location?: string;
  dates?: DateRange;
  description?: string;
  responsibilities?: string[];
  achievements?: string[];
  technologies?: TechId[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  subject: string;
  dates?: DateRange;
  modules?: string[];
  achievements?: string[];
  extra?: string;
}

export interface ApproachItem {
  id: "intentional" | "hands-on" | "adaptable" | "organised";
  title: string;
  description: string;
}

/**
 * Hand-written facts for the hero's `about-me.ts` window. The degree and
 * "currently learning" lines are derived from education and skills data.
 */
export interface AboutMeCode {
  stack: TechId[];
  mindset: string;
  openTo: string;
}

/** One line of the `about-me.ts` object. */
export interface AboutMeFact {
  key: string;
  /** Plain label for the screen-reader version. */
  label: string;
  value: string | readonly string[];
}

export interface Profile {
  firstName: string;
  lastName: string;
  greeting: string;
  descriptors: string[];
  intro: string;
  bio: string[];
  approach: ApproachItem[];
  musicNote?: string;
  /** Opening line of the Contact section. */
  contactIntro: string;
  /** Short line in the footer. */
  footerLine: string;
  aboutMeCode: AboutMeCode;
}

export type SocialId = "github" | "linkedin";

export interface Social {
  id: SocialId;
  label: string;
  href: string;
  /** Short line used on shortcut cards. */
  description: string;
}

export interface ChangelogEntry {
  version: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: string;
  added?: string[];
  improved?: string[];
  fixed?: string[];
}
