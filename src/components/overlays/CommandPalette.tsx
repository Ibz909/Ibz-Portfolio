"use client";

import { Command } from "cmdk";
import {
  FileText,
  FolderOpen,
  Hash,
  History,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { siGithub } from "simple-icons";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { navSections, sectionHref } from "@/config/navigation";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { useThemeSwitch } from "@/hooks/useThemeSwitch";
import { useOverlay } from "@/providers/OverlayProvider";
import { OverlayDialog } from "./OverlayDialog";

interface PaletteItem {
  id: string;
  label: string;
  icon: ReactNode;
  keywords?: string[];
  /** Shown on the right, e.g. a path or "↗" for external links. */
  hint?: string;
  run: () => void;
}

const iconClass = "size-4 shrink-0";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
      <path fill="currentColor" d={siGithub.path} />
    </svg>
  );
}

/** ⌘K / Ctrl K command palette. Every action also exists elsewhere. */
export function CommandPalette() {
  const { open, openOverlay, closeOverlay } = useOverlay();
  const router = useRouter();
  const { isDark, switchTheme } = useThemeSwitch();

  const go = (href: string) => {
    closeOverlay();
    router.push(href);
  };
  const openExternal = (href: string) => {
    closeOverlay();
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const groups: { heading: string; items: PaletteItem[] }[] = [
    {
      heading: "Navigate",
      items: navSections.map((section) => ({
        id: `section-${section.id}`,
        label: section.name,
        icon: <Hash className={iconClass} aria-hidden="true" />,
        hint: section.label,
        run: () => go(sectionHref(section.id)),
      })),
    },
    {
      heading: "Projects",
      items: projects
        .filter((project) => project.status !== "planned")
        .map((project) => ({
          id: `project-${project.slug}`,
          label: project.title,
          keywords: [project.category],
          icon: <FolderOpen className={iconClass} aria-hidden="true" />,
          hint: "Case study",
          run: () => go(`/projects/${project.slug}`),
        })),
    },
    {
      heading: "Links",
      items: [
        {
          id: "github",
          label: socials.github.label,
          icon: <GitHubIcon />,
          keywords: ["code", "source", "repositories"],
          hint: "↗",
          run: () => openExternal(socials.github.href),
        },
        {
          id: "linkedin",
          label: socials.linkedin.label,
          icon: <LinkedInIcon className={iconClass} />,
          hint: "↗",
          run: () => openExternal(socials.linkedin.href),
        },
        {
          id: "cv",
          label: "CV",
          keywords: ["resume", "curriculum vitae"],
          icon: <FileText className={iconClass} aria-hidden="true" />,
          hint: "/cv",
          run: () => go("/cv"),
        },
        {
          id: "changelog",
          label: "Changelog",
          keywords: ["version", "updates"],
          icon: <History className={iconClass} aria-hidden="true" />,
          hint: "/changelog",
          run: () => go("/changelog"),
        },
      ],
    },
    {
      heading: "Actions",
      items: [
        {
          id: "theme",
          label: `Switch to ${isDark ? "light" : "dark"} theme`,
          keywords: ["theme", "dark", "light", "mode", "appearance"],
          icon: isDark ? (
            <Sun className={iconClass} aria-hidden="true" />
          ) : (
            <Moon className={iconClass} aria-hidden="true" />
          ),
          run: () => {
            switchTheme("toggle");
            closeOverlay();
          },
        },
        {
          id: "terminal",
          label: "Open terminal",
          keywords: ["console", "shell", "commands"],
          icon: <Terminal className={iconClass} aria-hidden="true" />,
          run: () => openOverlay("terminal"),
        },
      ],
    },
  ];

  return (
    <OverlayDialog
      open={open === "palette"}
      onOpenChange={(next) => (next ? openOverlay("palette") : closeOverlay())}
      title="Command palette"
      description="Search for a section, project, link or action, then press Enter."
      placement="top"
      className="bg-surface"
    >
      <Command label="Command palette" loop className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span
            aria-hidden="true"
            className="font-mono text-sm text-accent-text"
          >
            ›
          </span>
          <Command.Input
            autoFocus
            placeholder="Search sections, projects and actions…"
            className="h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-fg-muted"
          />
        </div>
        <Command.List
          label="Results"
          className="max-h-[min(24rem,60dvh)] scroll-py-2 overflow-y-auto overscroll-contain p-2"
        >
          <Command.Empty className="px-3 py-8 text-center text-sm text-fg-muted">
            No matches. Try “projects” or “theme”.
          </Command.Empty>
          {groups.map((group) =>
            group.items.length > 0 ? (
              <Command.Group
                key={group.heading}
                heading={group.heading}
                className="mb-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6875rem] [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-fg-muted [&_[cmdk-group-heading]]:uppercase"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={item.id}
                    keywords={[item.label, ...(item.keywords ?? [])]}
                    onSelect={item.run}
                    className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 text-sm text-fg-secondary data-[selected=true]:bg-accent-soft data-[selected=true]:text-fg"
                  >
                    <span className="text-fg-muted">{item.icon}</span>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.hint ? (
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-fg-muted group-data-[selected=true]:text-fg-secondary"
                      >
                        {item.hint}
                      </span>
                    ) : null}
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null,
          )}
        </Command.List>
        <div
          aria-hidden="true"
          className="hidden items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.6875rem] text-fg-muted sm:flex"
        >
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </Command>
    </OverlayDialog>
  );
}
