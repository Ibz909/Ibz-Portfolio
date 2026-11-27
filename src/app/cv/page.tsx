import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CvContent } from "@/components/pages/CvContent";
import { site } from "@/config/site";
import { canonical } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "CV",
  description: `The CV of ${site.name}, Computer Science graduate.`,
  alternates: canonical("/cv"),
};

export default function CvPage() {
  return (
    <>
      <PageHeader
        back={{ href: "/", label: "Back to home" }}
        eyebrow="Curriculum vitae"
        title="CV"
        intro={<p>{site.cv.description}</p>}
      />
      <div className="container-site pt-12 pb-(--space-section) sm:pt-16">
        <CvContent cv={site.cv} />
      </div>
    </>
  );
}
