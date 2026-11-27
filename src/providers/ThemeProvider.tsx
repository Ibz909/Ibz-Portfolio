"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * next-themes stores the choice in localStorage and sets the `dark` or
 * `light` class on <html> with an inline script before the first paint,
 * so there is no flash of the wrong theme.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      themes={["dark", "light"]}
      storageKey="ibz-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
