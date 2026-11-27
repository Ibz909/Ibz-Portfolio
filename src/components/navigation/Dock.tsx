import { fullName } from "@/data/profile";
import { DockActions } from "./DockActions";
import { DockBrand } from "./DockBrand";
import { DockNav } from "./DockNav";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

/** Floating, sticky navigation dock. */
export function Dock() {
  return (
    <header className="sticky top-(--dock-top) z-40 mt-(--dock-top)">
      <div className="container-site">
        <div className="relative flex h-(--dock-height) items-center justify-between gap-4 rounded-xl border border-line-strong bg-surface/90 px-3 shadow-dock backdrop-blur-md sm:px-4">
          <DockBrand name={fullName} />

          <DockNav />

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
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
