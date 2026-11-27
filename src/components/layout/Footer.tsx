import { Headphones } from "lucide-react";
import Link from "next/link";
import { Monogram } from "@/components/navigation/Monogram";
import { navSections, sectionHref } from "@/config/navigation";
import { site } from "@/config/site";
import { fullName, profile } from "@/data/profile";
import { socials } from "@/data/socials";

/** Cached at build time so the page stays static; refreshes on each deploy. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex min-h-6 items-center text-sm text-fg-secondary transition-colors hover:text-fg";

export function Footer() {
  const elsewhere = [
    { label: socials.github.label, href: socials.github.href, external: true },
    {
      label: socials.linkedin.label,
      href: socials.linkedin.href,
      external: true,
    },
    {
      label: site.cv.label.replace(/^View /, ""),
      href: "/cv",
      external: false,
    },
    { label: "Changelog", href: "/changelog", external: false },
  ];

  return (
    <footer className="container-site">
      <div className="grid gap-10 border-t border-line py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
        <div>
          <Link
            href="/#home"
            className="inline-flex items-center gap-3 rounded-md"
            aria-label={`${fullName}, back to top`}
          >
            <Monogram className="h-6 w-auto text-fg" />
            <span className="font-semibold text-fg">{fullName}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-fg-secondary">
            {profile.footerLine}
          </p>
          {profile.musicNote ? (
            <p className="mt-5 flex max-w-xs items-start gap-2.5 text-sm text-fg-muted">
              <Headphones
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-text"
              />
              {profile.musicNote}
            </p>
          ) : null}
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
            Sections
          </p>
          <ul className="mt-4 grid gap-2.5">
            {navSections.map((section) => (
              <li key={section.id}>
                <Link
                  href={sectionHref(section.id)}
                  className={`${linkClass} font-mono`}
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
            Elsewhere
          </p>
          <ul className="mt-4 grid gap-2.5">
            {elsewhere.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-sm text-fg-muted">
        <p>
          © <CopyrightYear /> {fullName}
        </p>
        <p className="font-mono text-xs">v{site.version}</p>
      </div>
    </footer>
  );
}
