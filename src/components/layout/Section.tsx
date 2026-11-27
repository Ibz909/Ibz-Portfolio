import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface SectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: ReactNode;
  /** Content shown to the right of the heading block, e.g. controls. */
  aside?: ReactNode;
  children: ReactNode;
}

/** A homepage section: hairline divider, eyebrow, h2 and optional intro. */
export function Section({
  id,
  eyebrow,
  heading,
  intro,
  aside,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="container-site">
      <div className="border-t border-line section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 id={headingId} className="mt-4 text-heading font-bold">
              {heading}
            </h2>
            {intro ? (
              <div className="mt-3 text-lead text-fg-secondary">{intro}</div>
            ) : null}
          </div>
          {aside}
        </div>
        <div className="reveal mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
