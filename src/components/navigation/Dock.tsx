import Link from "next/link";
import { fullName } from "@/data/profile";
import { DockActions } from "./DockActions";
import { DockNav } from "./DockNav";
import { MobileMenu } from "./MobileMenu";
import { Monogram } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

/** Floating, sticky navigation dock. */
export function Dock() {
  return (
    <header className="sticky top-(--dock-top) z-40 mt-(--dock-top)">
      <div className="container-site">
        <div className="relative flex h-(--dock-height) items-center justify-between gap-4 rounded-xl border border-line-strong bg-surface/90 px-3 shadow-dock backdrop-blur-md sm:px-4">
          <Link
            href="/#home"
            className="flex items-center gap-3 rounded-md py-1 pr-2"
          >
            <Monogram className="h-6 w-auto text-fg" />
            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-line-strong sm:block"
            />
            {/* The name is the link's accessible name at every size (it's
                only visually hidden on phones), so the name and the visible
                text always match (WCAG 2.5.3). */}
            <span className="sr-only leading-tight sm:not-sr-only sm:block">
              <span className="block text-sm font-semibold text-fg">
                {fullName}
              </span>
              <span className="block font-mono text-xs text-fg-muted">
                ~/portfolio
              </span>
            </span>
          </Link>

          <DockNav />

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              <DockActions />
              <span
                aria-hidden="true"
                className="mx-1 h-6 w-px bg-line-strong"
              />
            </div>
            <ThemeToggle />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
