import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import { sectionHref } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[60dvh] flex-col justify-center py-24">
      <p className="font-mono text-sm text-accent-text">404</p>
      <h1 className="mt-4 text-display font-bold">Page not found</h1>
      <p className="mt-6 max-w-xl text-lead text-fg-secondary">
        This page doesn&apos;t exist, or it has moved. Try the homepage, or head
        straight to my projects.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
        <LinkButton href="/">Back to home</LinkButton>
        <LinkButton
          href={sectionHref("projects")}
          variant="text"
          icon={<ArrowRight className="size-4" />}
        >
          View projects
        </LinkButton>
      </div>
      <p className="mt-16 text-sm text-fg-muted">
        Followed a broken link?{" "}
        <Link
          href={sectionHref("contact")}
          className="text-accent-text underline-offset-4 hover:underline"
        >
          Let me know
        </Link>
        .
      </p>
    </div>
  );
}
