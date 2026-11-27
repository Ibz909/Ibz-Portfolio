import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface SectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: ReactNode;
  /** Content shown to the right of the heading block, e.g. controls. */
  aside?: ReactNode;
  /**
   * "split" puts the content beside the heading on large screens. Use it
   * for short sections, so a single item doesn't sit under a tall header.
   */
  layout?: "stacked" | "split";
  children: ReactNode;
}

/** A homepage section: hairline divider, eyebrow, h2 and optional intro. */
export function Section({
  id,
  eyebrow,
  heading,
  intro,
  aside,
  layout = "stacked",
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  const split = layout === "split";
  return (
    <section id={id} aria-labelledby={headingId} className="container-site">
      <div
        className={`border-t border-line section-y ${
          split
            ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16"
            : ""
        }`}
      >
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
        <div className={`reveal mt-10 sm:mt-12 ${split ? "lg:mt-0" : ""}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
