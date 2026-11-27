"use client";

import { Menu, Search, Terminal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { navSections, sectionHref } from "@/config/navigation";
import { useOverlay, type OverlayId } from "@/providers/OverlayProvider";

/** Disclosure menu for screens narrower than `md`. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { openOverlay } = useOverlay();

  const openFromMenu = (id: OverlayId) => {
    setOpen(false);
    // Focus the menu button first, so closing the overlay returns there
    // rather than to an item in the now-hidden menu.
    buttonRef.current?.focus();
    openOverlay(id);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-md border border-line-strong text-fg-secondary transition-colors hover:text-fg"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>
      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full mt-2 rounded-lg border border-line-strong bg-surface-raised p-2 shadow-dock"
      >
        <nav aria-label="Main">
          <ul className="grid gap-0.5">
            {navSections.map((section) => (
              <li key={section.id}>
                <Link
                  href={sectionHref(section.id)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-md px-4 text-fg transition-colors hover:bg-accent-softer"
                >
                  <span>{section.name}</span>
                  <span className="font-mono text-xs text-fg-muted">
                    {section.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-2">
          <button
            type="button"
            onClick={() => openFromMenu("palette")}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md text-sm text-fg-secondary transition-colors hover:bg-accent-softer hover:text-fg"
          >
            <Search aria-hidden="true" className="size-4" />
            Search
          </button>
          <button
            type="button"
            onClick={() => openFromMenu("terminal")}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md text-sm text-fg-secondary transition-colors hover:bg-accent-softer hover:text-fg"
          >
            <Terminal aria-hidden="true" className="size-4" />
            Terminal
          </button>
        </div>
      </div>
    </div>
  );
}
