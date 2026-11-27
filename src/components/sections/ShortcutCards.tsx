import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { siGithub } from "simple-icons";
import type { ReactNode } from "react";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { site } from "@/config/site";
import { socials } from "@/data/socials";

interface Shortcut {
  id: string;
  title: string;
  description: string;
  href: string;
  external: boolean;
  icon: ReactNode;
}

const shortcuts: Shortcut[] = [
  {
    id: "github",
    title: socials.github.label,
    description: socials.github.description,
    href: socials.github.href,
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="currentColor" d={siGithub.path} />
      </svg>
    ),
  },
  {
    id: "linkedin",
    title: socials.linkedin.label,
    description: socials.linkedin.description,
    href: socials.linkedin.href,
    external: true,
    icon: <LinkedInIcon className="size-5" />,
  },
  {
    id: "cv",
    title: site.cv.label,
    description: site.cv.description,
    href: "/cv",
    external: false,
    icon: <FileText aria-hidden="true" className="size-5" />,
  },
];

const cardClass =
  "group flex h-full items-center gap-4 rounded-lg border border-line-strong bg-surface/70 p-5 transition-[border-color,background-color,transform] duration-(--duration-base) ease-(--ease-out-soft) hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-raised sm:p-6";

function CardBody({ shortcut }: { shortcut: Shortcut }) {
  const Arrow = shortcut.external ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong bg-bg-deep text-fg transition-colors group-hover:text-accent-text">
        {shortcut.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-fg">{shortcut.title}</span>
        <span className="mt-0.5 block text-sm text-fg-secondary">
          {shortcut.description}
        </span>
      </span>
      <Arrow
        aria-hidden="true"
        className="size-5 shrink-0 text-fg-muted transition-[color,transform] duration-(--duration-base) group-hover:translate-x-0.5 group-hover:text-accent-text"
      />
      {shortcut.external ? (
        <span className="sr-only">(opens in a new tab)</span>
      ) : null}
    </>
  );
}

/** GitHub, LinkedIn and CV: each card is a single link. */
export function ShortcutCards() {
  return (
    <section
      aria-label="Profiles and CV"
      className="container-site pb-(--space-section)"
    >
      <ul className="grid gap-4 lg:grid-cols-3">
        {shortcuts.map((shortcut) => (
          <li key={shortcut.id}>
            {shortcut.external ? (
              <a
                href={shortcut.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                <CardBody shortcut={shortcut} />
              </a>
            ) : (
              <Link href={shortcut.href} className={cardClass}>
                <CardBody shortcut={shortcut} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
