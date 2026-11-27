import { ImageOff } from "lucide-react";
import Image from "next/image";
import { getPreviewScreenshots } from "@/lib/projects";
import type { Project } from "@/types/content";

interface ProjectPreviewProps {
  project: Project;
  /** Passed to next/image so the right file size is downloaded. */
  sizes: string;
  priority?: boolean;
}

function hostOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname}${pathname}`.replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

/**
 * A screenshot in a light application frame. Shows the dark-theme shot in
 * the dark site theme and the light one in the light theme; the hidden
 * one is `display: none`, so it is skipped by screen readers. Both load
 * eagerly so switching theme never shows an empty frame.
 */
export function ProjectPreview({
  project,
  sizes,
  priority = false,
}: ProjectPreviewProps) {
  const pair = getPreviewScreenshots(project);
  const address = hostOf(project.liveDemoUrl);

  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-surface shadow-raised">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-line bg-bg-alt px-4 py-2.5"
      >
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-control/60" />
          <span className="size-2 rounded-full bg-line-control/60" />
          <span className="size-2 rounded-full bg-line-control/60" />
        </span>
        {address ? (
          <span className="truncate rounded-sm bg-bg px-2.5 py-0.5 font-mono text-[0.6875rem] text-fg-muted">
            {address}
          </span>
        ) : null}
      </div>

      {pair ? (
        <div className="relative aspect-[16/10] bg-bg-deep">
          <Image
            src={pair.dark.src}
            alt={pair.dark.alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "eager"}
            className="object-cover object-top light:hidden"
          />
          {pair.light !== pair.dark ? (
            <Image
              src={pair.light.src}
              alt={pair.light.alt}
              fill
              sizes={sizes}
              loading="eager"
              className="hidden object-cover object-top light:block"
            />
          ) : null}
        </div>
      ) : (
        <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-bg-deep text-fg-muted">
          <ImageOff aria-hidden="true" className="size-6" />
          <p className="text-sm">Preview coming soon</p>
        </div>
      )}
    </div>
  );
}
