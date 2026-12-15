import { formatDateRange } from "@/lib/dates";
import { sectionHref } from "@/config/navigation";
import { site } from "@/config/site";
import { changelog } from "@/data/changelog";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { fullName, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { technologies, toolkit } from "@/data/skills";
import { socials } from "@/data/socials";
import { getExplorerSlots } from "@/lib/projects";

/**
 * The terminal's command registry. Commands are plain functions over the
 * site's typed data: input is only ever matched against this table, never
 * evaluated. Everything here is also available elsewhere on the site.
 */

export type Line =
  | { kind: "text"; text: string; tone?: "muted" | "error" | "accent" }
  | { kind: "link"; label: string; href: string; external?: boolean }
  | { kind: "rows"; rows: readonly (readonly [string, string])[] }
  | { kind: "suggest"; commands: readonly string[] };

export type Effect =
  | { type: "clear" }
  | { type: "theme"; theme: "light" | "dark" | "toggle" }
  | { type: "navigate"; href: string };

export interface CommandResult {
  lines: Line[];
  effect?: Effect;
}

export interface CommandContext {
  args: string[];
  /** Previously entered commands, oldest first. */
  history: readonly string[];
}

interface CommandDef {
  description: string;
  /** Hidden commands work but aren't listed by `help` or completion. */
  hidden?: boolean;
  run: (ctx: CommandContext) => CommandResult;
}

/** Longest input accepted; anything beyond it is ignored. */
export const MAX_INPUT = 200;

const text = (value: string, tone?: "muted" | "error" | "accent"): Line => ({
  kind: "text",
  text: value,
  tone,
});

const hostPath = (href: string) => href.replace(/^https?:\/\//, "");

const registry: Record<string, CommandDef> = {
  help: {
    description: "List available commands",
    run: () => ({
      lines: [
        text("Available commands:"),
        {
          kind: "rows",
          rows: visibleCommands().map(
            (name) => [name, registry[name]?.description ?? ""] as const,
          ),
        },
        text("Tip: use ↑ and ↓ for history, Tab to complete.", "muted"),
      ],
    }),
  },
  about: {
    description: "A short introduction",
    run: () => ({
      lines: [
        text(fullName, "accent"),
        ...profile.bio.map((paragraph) => text(paragraph)),
        {
          kind: "link",
          label: "Read more on the homepage",
          href: sectionHref("about"),
        },
      ],
    }),
  },
  whoami: {
    description: "Who you are, and who I am",
    run: () => ({
      lines: [
        text("visitor"),
        text(
          `You're browsing the portfolio of ${fullName}, ${profile.descriptors[0]?.toLowerCase() ?? "developer"}.`,
          "muted",
        ),
      ],
    }),
  },
  projects: {
    description: "List my projects",
    run: () => {
      const slots = getExplorerSlots(projects);
      return {
        lines: slots.map((slot): Line =>
          slot.kind === "project"
            ? {
                kind: "link",
                label: `${slot.project.title} — ${slot.project.category}`,
                href: `/projects/${slot.project.slug}`,
              }
            : text(`Project ${slot.position} — Coming soon`, "muted"),
        ),
      };
    },
  },
  skills: {
    description: "Technologies I use",
    run: () => ({
      lines: [
        {
          kind: "rows",
          rows: toolkit.map(
            (group) =>
              [
                group.title,
                group.items.map((id) => technologies[id].label).join(", "),
              ] as const,
          ),
        },
      ],
    }),
  },
  experience: {
    description: "Work experience",
    run: () =>
      experience.length === 0
        ? {
            lines: [
              text(
                "No roles are listed yet. Here's my education instead:",
                "muted",
              ),
              ...educationLines(),
            ],
          }
        : {
            lines: experience.map((entry) =>
              text(
                [entry.role, entry.organisation, formatDateRange(entry.dates)]
                  .filter(Boolean)
                  .join(" · "),
              ),
            ),
          },
  },
  education: {
    description: "My education",
    run: () => ({ lines: educationLines() }),
  },
  github: {
    description: "Open my GitHub profile",
    run: () => ({
      lines: [
        {
          kind: "link",
          label: hostPath(socials.github.href),
          href: socials.github.href,
          external: true,
        },
      ],
    }),
  },
  linkedin: {
    description: "Open my LinkedIn profile",
    run: () => ({
      lines: [
        {
          kind: "link",
          label: hostPath(socials.linkedin.href),
          href: socials.linkedin.href,
          external: true,
        },
      ],
    }),
  },
  cv: {
    description: "Go to my CV",
    run: () => ({
      lines: [text("Opening /cv …", "muted")],
      effect: { type: "navigate", href: "/cv" },
    }),
  },
  contact: {
    description: "Ways to get in touch",
    run: () => ({
      lines: [
        ...(site.contact.email
          ? [
              {
                kind: "link",
                label: site.contact.email,
                href: `mailto:${site.contact.email}`,
              } as const,
            ]
          : []),
        {
          kind: "link",
          label: "LinkedIn",
          href: socials.linkedin.href,
          external: true,
        },
        {
          kind: "link",
          label: "Contact section",
          href: sectionHref("contact"),
        },
      ],
    }),
  },
  theme: {
    description: "Switch theme: theme [light|dark]",
    run: ({ args }) => {
      const [choice] = args;
      if (choice === "light" || choice === "dark") {
        return {
          lines: [text(`Theme set to ${choice}.`, "muted")],
          effect: { type: "theme", theme: choice },
        };
      }
      if (choice) {
        return {
          lines: [
            text(
              `Unknown theme "${choice}". Try: theme light, theme dark.`,
              "error",
            ),
          ],
        };
      }
      return {
        lines: [text("Theme toggled.", "muted")],
        effect: { type: "theme", theme: "toggle" },
      };
    },
  },
  clear: {
    description: "Clear the screen",
    run: () => ({ lines: [], effect: { type: "clear" } }),
  },
  history: {
    description: "Commands you've entered",
    run: ({ history }) => ({
      lines:
        history.length === 0
          ? [text("No history yet.", "muted")]
          : history.map((entry, i) =>
              text(`${String(i + 1).padStart(3)}  ${entry}`),
            ),
    }),
  },
  version: {
    description: "Site version",
    run: () => ({ lines: [text(`v${site.version}`)] }),
  },
  changelog: {
    description: "What's changed on this site",
    run: () => {
      const latest = [...changelog].sort((a, b) =>
        b.date.localeCompare(a.date),
      )[0];
      return {
        lines: [
          latest
            ? text(`Latest: v${latest.version} — ${latest.title}`)
            : text("No releases yet. The changelog starts at v1.0.0.", "muted"),
          { kind: "link", label: "View the changelog", href: "/changelog" },
        ],
      };
    },
  },
  music: {
    description: "What's playing",
    hidden: true,
    run: () => ({
      lines: [text(profile.musicNote ?? "Silence. Focus mode.")],
    }),
  },
  sudo: {
    description: "Superuser",
    hidden: true,
    run: () => ({
      lines: [
        text("visitor is not in the sudoers file.", "error"),
        text("Nice try, though. This incident will not be reported.", "muted"),
      ],
    }),
  },
};

function educationLines(): Line[] {
  return education.map((entry) => {
    const dates = formatDateRange(entry.dates);
    return text(
      [`${entry.degree} ${entry.subject}`, entry.institution, dates]
        .filter(Boolean)
        .join(" · "),
    );
  });
}

export function visibleCommands(): string[] {
  return Object.keys(registry).filter((name) => !registry[name]?.hidden);
}

/** Edit distance, used to suggest a command after a typo. */
function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0] ?? 0;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j] ?? 0;
      row[j] = Math.min(
        current + 1,
        (row[j - 1] ?? 0) + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      previous = current;
    }
  }
  return row[b.length] ?? 0;
}

export function suggestCommands(input: string): string[] {
  const word = input.trim().toLowerCase();
  if (!word) return [];
  return visibleCommands()
    .filter((name) => name.startsWith(word) || distance(word, name) <= 2)
    .slice(0, 3);
}

/** Tab completion: the single visible command starting with the input. */
export function completeCommand(input: string): string | undefined {
  const word = input.trimStart().toLowerCase();
  if (!word || word.includes(" ")) return undefined;
  const matches = visibleCommands().filter((name) => name.startsWith(word));
  return matches.length === 1 ? matches[0] : undefined;
}

/** Parses and runs one line of input. Case-insensitive; never evaluates it. */
export function runCommand(
  raw: string,
  history: readonly string[] = [],
): CommandResult {
  const [name = "", ...args] = raw
    .slice(0, MAX_INPUT)
    .trim()
    .toLowerCase()
    .split(/\s+/);
  if (!name) return { lines: [] };

  const command = Object.hasOwn(registry, name) ? registry[name] : undefined;
  if (command) return command.run({ args, history });

  const suggestions = suggestCommands(name);
  return {
    lines: [
      text(`command not found: ${name}`, "error"),
      suggestions.length > 0
        ? { kind: "suggest", commands: suggestions }
        : text("Type “help” to see what's available.", "muted"),
    ],
  };
}
