import {
  Cloud,
  FolderOpen,
  HardDrive,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siClaude,
  siCloudflareworkers,
  siCss,
  siFastapi,
  siGit,
  siGithub,
  siHono,
  siHtml5,
  siJavascript,
  siMaplibre,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from "simple-icons";
import type { CSSProperties } from "react";
import type { TechId } from "@/types/content";

interface BrandEntry {
  icon: SimpleIcon;
  /** Use the brand colour in the light theme. */
  light?: boolean;
  /** Colour for the dark theme, where some brand colours disappear. */
  dark?: string;
}

const brands: Partial<Record<TechId, BrandEntry>> = {
  python: { icon: siPython, light: true, dark: "#5a9fd4" },
  html: { icon: siHtml5, light: true },
  css: { icon: siCss, light: true, dark: "#a78bda" },
  javascript: { icon: siJavascript, light: false, dark: "#f7df1e" },
  typescript: { icon: siTypescript, light: true, dark: "#4b93e0" },
  react: { icon: siReact, light: false, dark: "#61dafb" },
  tailwindcss: { icon: siTailwindcss, light: true },
  vite: { icon: siVite, light: true, dark: "#a77bff" },
  git: { icon: siGit, light: true },
  github: { icon: siGithub },
  "claude-code": { icon: siClaude, light: true },
  nextjs: { icon: siNextdotjs },
  hono: { icon: siHono, light: true },
  "cloudflare-workers": { icon: siCloudflareworkers, light: true },
  maplibre: { icon: siMaplibre, light: true, dark: "#6b9be0" },
  fastapi: { icon: siFastapi, light: true, dark: "#26b5a6" },
  postgresql: { icon: siPostgresql, light: true, dark: "#6d8ff0" },
};

/** Technologies with no Simple Icons mark get a plain, generic icon. */
const generic: Partial<Record<TechId, LucideIcon>> = {
  "local-storage": HardDrive,
  servicenow: Workflow,
  sharepoint: FolderOpen,
  azure: Cloud,
};

/**
 * Technology logo. Brand marks come from Simple Icons (imported one by
 * one); anything without a brand mark uses a Lucide icon. Decorative:
 * the technology name is always shown as text beside it.
 */
export function TechIcon({
  id,
  className = "size-4",
}: {
  id: TechId;
  className?: string;
}) {
  const brand = brands[id];
  if (!brand) {
    const Icon = generic[id] ?? HardDrive;
    return (
      <Icon
        aria-hidden="true"
        className={`${className} shrink-0 text-fg-muted`}
      />
    );
  }

  const hex = `#${brand.icon.hex}`;
  const style = {
    "--icon-dark": brand.dark ?? "currentColor",
    "--icon-light": brand.light ? hex : "currentColor",
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0 text-(--icon-dark) light:text-(--icon-light)`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={brand.icon.path} />
    </svg>
  );
}
