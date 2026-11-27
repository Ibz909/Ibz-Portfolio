import { Download, FileText } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { sectionHref } from "@/config/navigation";
import { formatIsoDate } from "@/lib/dates";
import { socials } from "@/data/socials";
import Link from "next/link";

export interface CvSettings {
  available: boolean;
  path: string;
  lastUpdated?: string;
}

const primaryClass =
  "inline-flex h-12 items-center gap-2 rounded-md bg-button px-6 font-medium text-on-button transition-colors hover:bg-button-hover";
const secondaryClass =
  "inline-flex h-12 items-center gap-2 rounded-md border border-line-strong px-5 font-medium text-fg transition-colors hover:border-line-control hover:bg-surface";

/**
 * The CV viewer when a PDF is configured, or an honest fallback when it
 * isn't. The fallback never shows a broken viewer or download button.
 */
export function CvContent({ cv }: { cv: CvSettings }) {
  if (!cv.available) {
    return (
      <div className="max-w-2xl rounded-lg border border-line-strong bg-surface p-6 sm:p-8">
        <FileText aria-hidden="true" className="size-6 text-accent-text" />
        <h2 className="mt-5 text-xl font-semibold tracking-tight">
          My CV is being updated
        </h2>
        <p className="mt-3 leading-relaxed text-fg-secondary">
          A downloadable copy will be available here soon. In the meantime, my
          LinkedIn profile has my latest background, and this site covers my
          projects, technologies and education.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ExternalLink
            href={socials.linkedin.href}
            icon={false}
            className={primaryClass}
          >
            <LinkedInIcon className="size-4" />
            View LinkedIn profile
          </ExternalLink>
          <Link
            href={sectionHref("experience")}
            className="text-sm font-medium text-accent-text underline-offset-4 hover:underline"
          >
            See my education
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <a href={cv.path} download className={primaryClass}>
          <Download aria-hidden="true" className="size-4" />
          Download PDF
        </a>
        <ExternalLink href={cv.path} className={secondaryClass}>
          Open in a new tab
        </ExternalLink>
        {cv.lastUpdated ? (
          <p className="text-sm text-fg-muted">
            Last updated{" "}
            <time dateTime={cv.lastUpdated}>
              {formatIsoDate(cv.lastUpdated)}
            </time>
          </p>
        ) : null}
      </div>
      {/* Phones rarely render inline PDFs, so the preview is desktop-only;
          the buttons above work everywhere. */}
      <object
        data={cv.path}
        type="application/pdf"
        aria-label="CV preview"
        className="mt-8 hidden h-[80vh] w-full max-w-5xl rounded-lg border border-line-strong bg-surface md:block"
      >
        <p className="p-6 text-fg-secondary">
          Your browser can&apos;t show the PDF here.{" "}
          <a href={cv.path} className="text-accent-text underline">
            Download the CV
          </a>{" "}
          instead.
        </p>
      </object>
    </div>
  );
}
