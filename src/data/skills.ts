import type { TechId, Technology, ToolkitGroup } from "@/types/content";

/** Every technology the site can name. Labels and icons are looked up by id. */
export const technologies: Record<TechId, Technology> = {
  python: { id: "python", label: "Python" },
  html: { id: "html", label: "HTML5" },
  css: { id: "css", label: "CSS3" },
  javascript: { id: "javascript", label: "JavaScript" },
  typescript: { id: "typescript", label: "TypeScript" },
  react: { id: "react", label: "React" },
  tailwindcss: { id: "tailwindcss", label: "Tailwind CSS" },
  vite: { id: "vite", label: "Vite" },
  git: { id: "git", label: "Git" },
  github: { id: "github", label: "GitHub" },
  "claude-code": {
    id: "claude-code",
    label: "Claude Code",
    note: "Used to support implementation, experimentation and problem-solving.",
  },
  nextjs: { id: "nextjs", label: "Next.js", contexts: ["exploring"] },
  "local-storage": { id: "local-storage", label: "Local storage" },
  // From the RES Group IT internships (CV).
  servicenow: { id: "servicenow", label: "ServiceNow" },
  sharepoint: { id: "sharepoint", label: "SharePoint" },
  azure: { id: "azure", label: "Microsoft Azure" },
  // Project technologies, shown on project cards and case studies.
  hono: { id: "hono", label: "Hono" },
  "cloudflare-workers": {
    id: "cloudflare-workers",
    label: "Cloudflare Workers",
  },
  maplibre: { id: "maplibre", label: "MapLibre GL JS" },
  fastapi: { id: "fastapi", label: "FastAPI" },
  postgresql: { id: "postgresql", label: "PostgreSQL + PostGIS" },
};

/** The toolkit section. Only confirmed technologies are listed. */
export const toolkit: ToolkitGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["python", "html", "css", "javascript", "typescript"],
  },
  {
    id: "frameworks",
    title: "Frameworks & libraries",
    items: ["react", "tailwindcss"],
  },
  { id: "tools", title: "Tools", items: ["vite", "git", "github"] },
  {
    id: "it-platforms",
    title: "IT platforms",
    items: ["servicenow", "sharepoint", "azure"],
  },
  { id: "ai", title: "AI-assisted development", items: ["claude-code"] },
  { id: "exploring", title: "Currently exploring", items: ["nextjs"] },
];
