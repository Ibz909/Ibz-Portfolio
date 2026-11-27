"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/useMounted";
import { Tooltip } from "@/components/ui/Tooltip";

/** Two-position switch. Visuals follow the <html> class, so no hydration mismatch. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = !mounted || resolvedTheme !== "light";
  const label = mounted
    ? `Switch to ${isDark ? "light" : "dark"} theme`
    : "Toggle theme";

  function toggle() {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(() => root.classList.remove("theme-transition"), 300);
  }

  return (
    <Tooltip label={label}>
      {(describedBy) => (
        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          {...describedBy}
          className="relative inline-flex h-9 w-[3.75rem] shrink-0 items-center rounded-md border border-line-strong bg-bg-deep px-1 transition-colors hover:border-line-control"
        >
          <span
            aria-hidden="true"
            className="absolute top-1 left-1 grid size-7 place-items-center rounded-sm bg-surface-raised text-accent-text shadow-sm transition-transform duration-(--duration-base) ease-(--ease-out-soft) light:translate-x-[1.375rem] light:bg-button light:text-on-button"
          >
            <Moon className="size-4 light:hidden" strokeWidth={2} />
            <Sun className="hidden size-4 light:block" strokeWidth={2} />
          </span>
        </button>
      )}
    </Tooltip>
  );
}
