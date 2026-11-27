import { ExternalLink as ExternalIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Hide the trailing icon, e.g. when the link already has one. */
  icon?: boolean;
}

/** A link that opens in a new tab, safely, and says so to screen readers. */
export function ExternalLink({
  href,
  children,
  className = "",
  icon = true,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      {children}
      {icon ? (
        <ExternalIcon aria-hidden="true" className="size-3.5 shrink-0" />
      ) : null}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
