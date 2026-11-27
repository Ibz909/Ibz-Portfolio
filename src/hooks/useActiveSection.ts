"use client";

import { useEffect, useState } from "react";

/** Sections count as reached once their top passes this share of the viewport. */
const LINE = 0.4;

/**
 * Returns the id of the last listed section whose top has scrolled past a
 * line 40% down the viewport. Sections without a nav link (such as
 * Technologies) therefore keep the previous link active.
 *
 * An IntersectionObserver on the top 40% of the viewport fires whenever a
 * section's top crosses that line, so no scroll listener is needed. The
 * dock lives in the layout and can hydrate before the page's sections have
 * streamed in, so a MutationObserver picks sections up as they appear.
 */
export function useActiveSection(
  ids: readonly string[],
  enabled = true,
): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const sectionIds = key.split("|");
    const observed = new Set<Element>();

    const findSections = () =>
      sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      const sections = findSections();
      if (sections.length === 0) return;
      const line = window.innerHeight * LINE;
      let current = sections[0]?.id ?? null;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      // At the very bottom, the last section may never reach the line.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const last = sections[sections.length - 1];
      setActive(atBottom && last ? last.id : current);
    };

    const intersection = new IntersectionObserver(update, {
      rootMargin: `0px 0px -${(1 - LINE) * 100}% 0px`,
      threshold: [0, 1],
    });

    const observeNew = () => {
      for (const el of findSections()) {
        if (!observed.has(el)) {
          observed.add(el);
          intersection.observe(el);
        }
      }
      update();
    };

    const mutations = new MutationObserver(observeNew);
    mutations.observe(document.body, { childList: true, subtree: true });
    observeNew();

    return () => {
      mutations.disconnect();
      intersection.disconnect();
    };
  }, [key, enabled]);

  return enabled ? active : null;
}
