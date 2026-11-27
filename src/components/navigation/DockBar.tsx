"use client";

import type { ReactNode } from "react";
import { useScrolledPast } from "@/hooks/useScrolledPast";

/** Pixels of scroll after which the dock goes compact. */
const COLLAPSE_AFTER = 32;

/**
 * The dock's bar. Between `md` and `lg` only the monogram shows, so the bar
 * is always a compact, centred width. From `lg` it's full width with the
 * name at the top; once the page scrolls it sets `data-collapsed`, the name
 * folds away (see DockBrand) and the bar narrows. Both return at the top. The links
 * sit between the brand and the controls (justify-between), which keeps
 * the gaps even at both widths and lets them glide as the bar resizes. They're
 * plain CSS transitions on one shared attribute, so they stay in sync and
 * are removed under reduced motion.
 */
export function DockBar({ children }: { children: ReactNode }) {
  const collapsed = useScrolledPast(COLLAPSE_AFTER);
  return (
    <div
      data-collapsed={collapsed}
      className="group/dock relative mx-auto flex h-(--dock-height) w-full max-w-(--content-max) items-center justify-between gap-4 rounded-xl border border-line-strong bg-surface/90 px-3 shadow-dock backdrop-blur-md transition-[max-width] duration-(--duration-slow) ease-(--ease-out-soft) sm:px-4 md:max-w-[47rem] lg:max-w-(--content-max) lg:data-[collapsed=true]:max-w-[50rem]"
    >
      {children}
    </div>
  );
}
