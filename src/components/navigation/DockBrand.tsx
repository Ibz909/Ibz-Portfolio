"use client";

import Link from "next/link";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { Monogram } from "./Monogram";

/** Pixels of scroll after which the name folds away. */
const COLLAPSE_AFTER = 32;

/**
 * The dock's home link: the monogram, plus the name and `~/portfolio` on
 * large screens. The name folds away once the page is scrolled and returns
 * at the top. It folds with a 1fr → 0fr grid column, so it stays in the
 * accessibility tree (the link's accessible name never changes) and the
 * movement is a plain CSS transition, removed under reduced motion.
 */
export function DockBrand({ name }: { name: string }) {
  const collapsed = useScrolledPast(COLLAPSE_AFTER);

  return (
    <Link
      href="/#home"
      data-collapsed={collapsed}
      className="group/brand flex items-center rounded-md py-1 pr-2"
    >
      <Monogram className="h-6 w-auto shrink-0 text-fg" />
      {/* Below lg only the monogram shows; the name is still the link's
          accessible name (WCAG 2.5.3). */}
      <span className="sr-only lg:not-sr-only lg:grid lg:grid-cols-[1fr] lg:opacity-100 lg:transition-[grid-template-columns,opacity] lg:duration-(--duration-base) lg:ease-(--ease-out-soft) lg:group-data-[collapsed=true]/brand:grid-cols-[0fr] lg:group-data-[collapsed=true]/brand:opacity-0">
        <span className="flex min-w-0 items-center gap-3 overflow-hidden pl-3">
          <span
            aria-hidden="true"
            className="h-7 w-px shrink-0 bg-line-strong"
          />
          <span className="leading-tight whitespace-nowrap">
            <span className="block text-sm font-semibold text-fg">{name}</span>
            <span className="block font-mono text-xs text-fg-muted">
              ~/portfolio
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
