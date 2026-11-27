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
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-0.5 lg:gap-1.5">
        {navSections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <Link
                href={sectionHref(section.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex h-9 items-center rounded-sm px-2.5 font-mono text-[0.8125rem] transition-colors duration-(--duration-fast) lg:px-3 lg:text-sm ${
                  isActive
                    ? "text-accent-text"
                    : "text-fg-secondary hover:text-fg"
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-accent transition-[opacity,transform] duration-(--duration-base) ease-(--ease-out-soft) lg:inset-x-3 ${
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
