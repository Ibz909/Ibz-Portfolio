import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { TechTagList } from "@/components/ui/TechTag";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { formatDateRange } from "@/lib/dates";
import type { EducationEntry, ExperienceEntry } from "@/types/content";

function TimelineItem({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="group/item relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-5 pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute top-11 bottom-1 left-5 w-px -translate-x-1/2 bg-line-strong group-last/item:hidden"
      />
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-md border border-line-strong bg-surface text-accent-text"
      >
        {icon}
      </span>
      <div className="pt-1.5">{children}</div>
    </li>
  );
}

function Meta({ items }: { items: (string | undefined)[] }) {
  const shown = items.filter(Boolean);
  if (shown.length === 0) return null;
  return <p className="mt-1 text-sm text-fg-muted">{shown.join(" · ")}</p>;
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-fg">{title}</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-secondary marker:text-fg-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const hasDetails = Boolean(
    entry.responsibilities?.length || entry.achievements?.length,
  );
  return (
    <TimelineItem icon={<Briefcase className="size-4" />}>
      <h3 className="text-lg font-semibold text-fg">{entry.role}</h3>
      <p className="text-fg-secondary">{entry.organisation}</p>
      <Meta
        items={[entry.type, entry.location, formatDateRange(entry.dates)]}
      />
      {entry.description ? (
        <p className="mt-3 max-w-2xl leading-relaxed text-fg-secondary">
          {entry.description}
        </p>
      ) : null}
      {hasDetails ? (
        <details className="group mt-3 max-w-2xl">
          <summary className="cursor-pointer text-sm font-medium text-accent-text">
            <span className="group-open:hidden">Show details</span>
            <span className="hidden group-open:inline">Hide details</span>
          </summary>
          <List title="Responsibilities" items={entry.responsibilities} />
          <List title="Achievements" items={entry.achievements} />
        </details>
      ) : null}
      {entry.technologies?.length ? (
        <div className="mt-4">
          <TechTagList
            ids={entry.technologies}
            label={`Technologies used at ${entry.organisation}`}
          />
        </div>
      ) : null}
    </TimelineItem>
  );
}

function EducationItem({ entry }: { entry: EducationEntry }) {
  return (
    <TimelineItem icon={<GraduationCap className="size-4" />}>
      <h3 className="text-lg font-semibold text-fg">
        {entry.degree} {entry.subject}
      </h3>
      <p className="text-fg-secondary">{entry.institution}</p>
      <Meta items={[formatDateRange(entry.dates)]} />
      {entry.extra ? (
        <p className="mt-3 max-w-2xl leading-relaxed text-fg-secondary">
          {entry.extra}
        </p>
      ) : null}
      <List title="Modules" items={entry.modules} />
      <List title="Achievements" items={entry.achievements} />
    </TimelineItem>
  );
}

/**
 * Shows experience then education, kept short: the CV link beside the
 * heading has the full detail. While there are no experience entries the
 * section is about education only, with no empty placeholders.
 */
export function Experience() {
  const hasExperience = experience.length > 0;
  return (
    <Section
      id="experience"
      eyebrow="Background"
      heading={hasExperience ? "Experience & Education" : "Education"}
      layout={hasExperience ? "stacked" : "split"}
      aside={
        <Link
          href="/cv"
          className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-accent-text"
        >
          View full CV
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:translate-x-0.5"
          />
        </Link>
      }
    >
      <div
        className={
          hasExperience ? "grid gap-12 lg:grid-cols-2 lg:gap-16" : "lg:pt-12"
        }
      >
        {hasExperience ? (
          <div>
            <p className="mb-6 font-mono text-xs tracking-wide text-fg-muted uppercase">
              Experience
            </p>
            <ol>
              {experience.map((entry) => (
                <ExperienceItem key={entry.id} entry={entry} />
              ))}
            </ol>
          </div>
        ) : null}
        <div>
          {hasExperience ? (
            <p className="mb-6 font-mono text-xs tracking-wide text-fg-muted uppercase">
              Education
            </p>
          ) : null}
          <ol>
            {education.map((entry) => (
              <EducationItem key={entry.id} entry={entry} />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
