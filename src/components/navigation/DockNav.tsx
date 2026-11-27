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
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {navSections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <Link
                href={sectionHref(section.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex h-9 items-center rounded-sm px-3 font-mono text-[0.8125rem] transition-colors duration-(--duration-fast) ${
                  isActive
                    ? "text-accent-text"
                    : "text-fg-secondary hover:text-fg"
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent transition-[opacity,transform] duration-(--duration-base) ease-(--ease-out-soft) ${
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
