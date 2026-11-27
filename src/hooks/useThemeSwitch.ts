"use client";

import { useTheme } from "next-themes";
import { useCallback } from "react";

export type ThemeChoice = "light" | "dark" | "toggle";

/**
 * Switches theme with a short colour transition. The transition class is
 * only present during the switch, so nothing animates on page load.
 */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const switchTheme = useCallback(
    (choice: ThemeChoice) => {
      const next = choice === "toggle" ? (isDark ? "light" : "dark") : choice;
      const root = document.documentElement;
      root.classList.add("theme-transition");
      setTheme(next);
      window.setTimeout(() => root.classList.remove("theme-transition"), 300);
    },
    [isDark, setTheme],
  );

  return { isDark, switchTheme };
}
