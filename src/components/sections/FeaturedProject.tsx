import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechTagList } from "@/components/ui/TechTag";
import { projects } from "@/data/projects";
import { getFeaturedProject } from "@/lib/projects";

export function FeaturedProject() {
  const project = getFeaturedProject(projects);
  if (!project) return null;

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="container-site pb-16 sm:pb-20"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionLabel>Featured Project</SectionLabel>
          <h2 id="featured-heading" className="mt-4 text-heading font-bold">
            {project.title}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-fg-muted">
            {project.category}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-fg-secondary">
            {project.summary}
          </p>
          {project.description ? (
            <p className="mt-3 max-w-xl leading-relaxed text-fg-secondary">
              {project.description}
            </p>
          ) : null}
          <div className="mt-7">
            <TechTagList
              ids={project.technologies}
              label={`Technologies used in ${project.title}`}
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <LinkButton
              href={`/projects/${project.slug}`}
              variant="text"
              icon={<ArrowRight className="size-4" />}
              aria-label={`View project: ${project.title} case study`}
            >
              View Project
            </LinkButton>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-6 items-center gap-1.5 text-sm text-fg-secondary underline-offset-4 transition-colors hover:text-fg hover:underline"
              >
                Live demo
                <ExternalLink aria-hidden="true" className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>

        <ProjectPreview
          project={project}
          sizes="(min-width: 1024px) 680px, 100vw"
        />
      </div>
    </section>
  );
}
