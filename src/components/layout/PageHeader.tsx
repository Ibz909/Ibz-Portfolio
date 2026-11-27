import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PageHeaderProps {
  back: { href: string; label: string };
  eyebrow: string;
  title: string;
  /** Lets an enclosing landmark use the h1 as its label. */
  titleId?: string;
  intro?: ReactNode;
  children?: ReactNode;
}

/** Top of a standalone page: back link, eyebrow, h1, intro and actions. */
export function PageHeader({
  back,
  eyebrow,
  title,
  titleId,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <header className="container-site pt-10 sm:pt-14">
      <Link
        href={back.href}
        className="group inline-flex items-center gap-2 rounded-sm text-sm text-fg-secondary transition-colors hover:text-fg"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:-translate-x-0.5"
        />
        {back.label}
      </Link>
      <div className="mt-10 max-w-3xl sm:mt-14">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 id={titleId} className="mt-4 text-display font-bold">
          {title}
        </h1>
        {intro ? (
          <div className="mt-6 text-lead text-fg-secondary">{intro}</div>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </header>
  );
}
