"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navSections, sectionHref } from "@/config/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

const ids = navSections.map((section) => section.id);

/** Desktop section links with an active indicator (text colour plus underline). */
export function DockNav() {
  const onHome = usePathname() === "/";
  const active = useActiveSection(ids, onHome) ?? (onHome ? "home" : null);

  return (
    // From lg the links are centred in the dock, so they stay put while
    // the name beside the monogram folds away on scroll.
    <nav
      aria-label="Main"
      className="hidden md:block lg:absolute lg:left-1/2 lg:-translate-x-1/2"
    >
      <ul className="flex items-center gap-1">
        {navSections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <Link
                href={sectionHref(section.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex h-9 items-center rounded-sm px-2 font-mono text-[0.8125rem] transition-colors duration-(--duration-fast) lg:px-3 ${
                  isActive
                    ? "text-accent-text"
                    : "text-fg-secondary hover:text-fg"
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent transition-[opacity,transform] duration-(--duration-base) ease-(--ease-out-soft) lg:inset-x-3 ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-50 opacity-0"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
