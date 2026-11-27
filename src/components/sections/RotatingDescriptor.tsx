"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const INTERVAL_MS = 3200;

/**
 * Cycles through descriptors without layout shift: every item sits in the
 * same grid cell, so the box is sized by the longest one. Screen readers
 * get the full list once. A pause button meets WCAG 2.2.2.
 */
export function RotatingDescriptor({ items }: { items: readonly string[] }) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = !reducedMotion && !paused && items.length > 1;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [running, items.length]);

  const control =
    !reducedMotion && items.length > 1 ? (
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={
          paused
            ? "Resume rotating descriptions"
            : "Pause rotating descriptions"
        }
        className="-mt-0.5 -ml-2 inline-flex size-8 shrink-0 items-center justify-center rounded-sm text-fg-muted transition-colors hover:text-fg"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-3.5" />
        ) : (
          <Pause aria-hidden="true" className="size-3.5" />
        )}
      </button>
    ) : null;

  return (
    // Top-aligned: the box is sized by the longest item, which may wrap.
    <div className="flex items-start gap-2">
      <p className="sr-only">{items.join(", ")}</p>
      {control}
      <p
        aria-hidden="true"
        className="grid text-lg font-medium text-fg-secondary sm:text-xl"
      >
        {items.map((item, i) => (
          <span
            key={item}
            className={`col-start-1 row-start-1 transition-[opacity,transform] duration-(--duration-slow) ease-(--ease-out-soft) ${
              i === index
                ? "translate-y-0 opacity-100"
                : "translate-y-1.5 opacity-0"
            }`}
          >
            {item}
          </span>
        ))}
      </p>
    </div>
  );
}
