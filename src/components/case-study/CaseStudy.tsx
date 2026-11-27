import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Gallery } from "@/components/case-study/Gallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { TechIcon } from "@/components/ui/TechIcon";
import { sectionHref } from "@/config/navigation";
import { technologies } from "@/data/skills";
import type { Project, ProjectStatus } from "@/types/content";

export const statusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-development": "In development",
  planned: "Planned",
  archived: "Archived",
};

export interface CaseStudySection {
  id: string;
  title: string;
  content: ReactNode;
}

function List({
  items,
  marker = false,
}: {
  items: string[];
  marker?: boolean;
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-fg-secondary">
          {marker ? (
            <Check
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-accent-text"
            />
          ) : (
            <span
              aria-hidden="true"
              className="mt-2.5 h-px w-3 shrink-0 bg-line-control"
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Prose({ children }: { children: string }) {
  return <p className="leading-relaxed text-fg-secondary">{children}</p>;
}

const has = <T,>(list: T[] | undefined): list is T[] =>
  list !== undefined && list.length > 0;

/**
 * The case study's sections, in reading order. Every section is optional
 * and left out when its data is missing, so nothing is ever padded.
 */
export function getCaseStudySections(project: Project): CaseStudySection[] {
  const sections: (CaseStudySection | false)[] = [
    !!project.description && {
      id: "overview",
      title: "Overview",
      content: <Prose>{project.description}</Prose>,
    },
    !!project.motivation && {
      id: "motivation",
      title: "Why I built it",
      content: <Prose>{project.motivation}</Prose>,
    },
    has(project.implementedFeatures) && {
      id: "features",
      title: "What it does",
      content: <List items={project.implementedFeatures} marker />,
    },
    has(project.designDecisions) && {
      id: "decisions",
      title: "Key decisions",
      content: <List items={project.designDecisions} />,
    },
    !!project.architecture && {
      id: "architecture",
      title: "How it's built",
      content: <Prose>{project.architecture}</Prose>,
    },
    has(project.challenges) && {
      id: "challenges",
      title: "Challenges and solutions",
      content: (
        <dl className="space-y-6">
          {project.challenges.map(({ challenge, solution }) => (
            <div key={challenge}>
              <dt className="font-medium text-fg">{challenge}</dt>
              <dd className="mt-1.5 leading-relaxed text-fg-secondary">
                {solution}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    has(project.personalContributions) && {
      id: "contributions",
      title: "My contributions",
      content: <List items={project.personalContributions} />,
    },
    !!project.aiAssistance && {
      id: "ai",
      title: "How AI was used",
      content: <Prose>{project.aiAssistance}</Prose>,
    },
    has(project.lessonsLearned) && {
      id: "lessons",
      title: "What I learned",
      content: <List items={project.lessonsLearned} />,
    },
    has(project.plannedFeatures) && {
      id: "next",
      title: "What's next",
      content: <List items={project.plannedFeatures} />,
    },
    has(project.screenshots) && {
      id: "screenshots",
      title: "Screenshots",
      content: (
        <Gallery title={project.title} screenshots={project.screenshots} />
      ),
    },
  ];
  return sections.filter((s): s is CaseStudySection => s !== false);
}

const metaLabel = "font-mono text-xs tracking-wide text-fg-muted uppercase";

export function CaseStudy({ project }: { project: Project }) {
  const sections = getCaseStudySections(project);

  return (
    <article aria-labelledby="case-study-title">
      <PageHeader
        back={{ href: sectionHref("projects"), label: "Back to projects" }}
        eyebrow={project.category}
        title={project.title}
        titleId="case-study-title"
        intro={<p>{project.summary}</p>}
      >
        {project.liveDemoUrl || project.repositoryUrl ? (
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {project.liveDemoUrl ? (
              <ExternalLink
                href={project.liveDemoUrl}
                className="h-12 rounded-md bg-button px-6 font-medium text-on-button transition-colors hover:bg-button-hover"
              >
                Live demo
              </ExternalLink>
            ) : null}
            {project.repositoryUrl ? (
              <ExternalLink
                href={project.repositoryUrl}
                className="font-medium text-accent-text underline-offset-4 hover:underline"
              >
                Source on GitHub
              </ExternalLink>
            ) : null}
          </div>
        ) : null}
      </PageHeader>

      <div className="container-site mt-14 sm:mt-16">
        <div className="max-w-5xl">
          <ProjectPreview
            project={project}
            priority
            sizes="(min-width: 1100px) 1024px, 100vw"
          />
        </div>
      </div>

      <div className="container-site grid gap-12 section-y lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
        <aside className="lg:sticky lg:top-(--dock-offset) lg:self-start">
          <dl className="grid gap-8 sm:grid-cols-3 lg:grid-cols-1">
            <div>
              <dt className={metaLabel}>Status</dt>
              <dd className="mt-2 text-sm text-fg">
                {statusLabels[project.status]}
              </dd>
            </div>
            <div>
              <dt className={metaLabel}>Built with</dt>
              <dd className="mt-3">
                <ul className="space-y-2.5">
                  {project.technologies.map((id) => (
                    <li
                      key={id}
                      className="flex items-center gap-2.5 text-sm text-fg-secondary"
                    >
                      <TechIcon id={id} />
                      {technologies[id].label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {sections.length > 1 ? (
              <div className="hidden lg:block">
                <dt className={metaLabel}>On this page</dt>
                <dd className="mt-3">
                  <nav aria-label="On this page">
                    <ul className="space-y-2">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="text-sm text-fg-secondary transition-colors hover:text-fg"
                          >
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>

        <div className="max-w-3xl space-y-16 sm:space-y-20">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="reveal"
            >
              <h2
                id={`${section.id}-heading`}
                className="text-xl font-semibold tracking-tight text-fg"
              >
                {section.title}
              </h2>
              <div className="mt-5">{section.content}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
