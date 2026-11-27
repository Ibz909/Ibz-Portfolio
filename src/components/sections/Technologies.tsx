import { Section } from "@/components/layout/Section";
import { TechIcon } from "@/components/ui/TechIcon";
import { technologies, toolkit } from "@/data/skills";

/** A compact, scannable list: one row per category. No levels or charts. */
export function Technologies() {
  return (
    <Section
      id="technologies"
      eyebrow="Technologies"
      heading="My technical toolkit."
      intro="Languages, frameworks and tools I use to turn ideas into applications."
    >
      <dl className="divide-y divide-line border-y border-line">
        {toolkit.map((group) => (
          <div
            key={group.id}
            className="grid gap-4 py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:items-start md:gap-8"
          >
            <dt className="pt-1.5 text-sm font-semibold text-fg">
              {group.title}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {group.items.map((id) => {
                  const tech = technologies[id];
                  return (
                    <li key={id} className="flex flex-col gap-1.5">
                      <span className="inline-flex h-9 w-fit items-center gap-2 rounded-md border border-line bg-surface/60 px-3 text-sm text-fg-secondary transition-colors hover:border-line-strong hover:text-fg">
                        <TechIcon id={id} />
                        {tech.label}
                      </span>
                      {tech.note ? (
                        <span className="max-w-md text-sm text-fg-muted">
                          {tech.note}
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
