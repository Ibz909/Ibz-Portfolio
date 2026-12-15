import { ArrowRight, Clock, ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { TechTagList } from "@/components/ui/TechTag";
import type { Project } from "@/types/content";
import { ProjectPreview } from "./ProjectPreview";

const iconBox =
  "grid size-10 shrink-0 place-items-center overflow-hidden rounded-md border border-line-strong bg-bg-deep";

/**
 * The project's own app icon when it has one; otherwise a crop of its
 * thumbnail, or a generic folder icon.
 */
export function ProjectTab({ project }: { project: Project }) {
  return (
    <>
      {project.icon ? (
        <Image
          src={project.icon}
          alt=""
          width={40}
          height={40}
          unoptimized={project.icon.endsWith(".svg")}
          className="size-10 shrink-0 rounded-md"
        />
      ) : (
        <span className={iconBox}>
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt=""
              width={40}
              height={40}
              className="size-full object-cover object-left-top"
            />
          ) : (
            <FolderGit2
              aria-hidden="true"
              className="size-4 text-fg-secondary"
            />
          )}
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate font-medium text-fg">
          {project.title}
        </span>
        <span className="block truncate text-sm text-fg-muted">
          {project.category}
        </span>
      </span>
    </>
  );
}

export function ComingSoonTab({ position }: { position: number }) {
  return (
    <>
      <span className={`${iconBox} border-dashed`}>
        <Clock aria-hidden="true" className="size-4 text-fg-muted" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-fg-secondary">
          Project {position} — Coming soon
        </span>
        <span className="block truncate text-sm text-fg-muted">
          In development
        </span>
      </span>
    </>
  );
}

const panelGrid =
  "grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:items-center";

export function ProjectPanel({ project }: { project: Project }) {
  return (
    <div className={panelGrid}>
      <ProjectPreview
        project={project}
        sizes="(min-width: 1280px) 520px, (min-width: 1024px) 800px, 100vw"
      />
      <div>
        <p className="text-sm font-medium text-fg-muted">{project.category}</p>
        <h3 className="mt-1 text-2xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-fg-secondary">
          {project.summary}
        </p>
        <div className="mt-5">
          <TechTagList
            ids={project.technologies}
            label={`Technologies used in ${project.title}`}
          />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <LinkButton
            href={`/projects/${project.slug}`}
            icon={<ArrowRight className="size-4" />}
            className="h-11! px-5!"
          >
            Learn more
            <span className="sr-only"> about {project.title}</span>
          </LinkButton>
          {project.repositoryUrl ? (
            <ExternalTextLink href={project.repositoryUrl}>
              Source
            </ExternalTextLink>
          ) : null}
          {project.liveDemoUrl ? (
            <ExternalTextLink href={project.liveDemoUrl}>
              Live demo
            </ExternalTextLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ExternalTextLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-6 items-center gap-1.5 text-sm text-fg-secondary underline-offset-4 transition-colors hover:text-fg hover:underline"
    >
      {children}
      <ExternalLink aria-hidden="true" className="size-3.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function ComingSoonPanel({ position }: { position: number }) {
  return (
    <div className={panelGrid}>
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-line-strong bg-bg-deep/60 text-fg-muted">
        <Clock aria-hidden="true" className="size-7" />
        <p className="font-mono text-xs">preview pending</p>
      </div>
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-fg-secondary">
          Project {position} — Coming soon
        </h3>
        <p className="mt-3 leading-relaxed text-fg-muted">
          In development, check back soon.
        </p>
      </div>
    </div>
  );
}
