import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ChangelogList } from "@/components/pages/ChangelogList";
import { changelog } from "@/data/changelog";
import { canonical } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Notable changes to this portfolio site, release by release.",
  alternates: canonical("/changelog"),
};

export default function ChangelogPage() {
  return (
    <>
      <PageHeader
        back={{ href: "/", label: "Back to home" }}
        eyebrow="Changelog"
        title="What's changed"
        intro={<p>Notable changes to this site, release by release.</p>}
      />
      <div className="container-site pt-12 pb-(--space-section) sm:pt-16">
        <ChangelogList entries={changelog} />
      </div>
    </>
  );
}
