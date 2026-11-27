import {
  CalendarCheck,
  Compass,
  Hammer,
  Shuffle,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";
import type { ApproachItem } from "@/types/content";

const approachIcons: Record<ApproachItem["id"], LucideIcon> = {
  intentional: Compass,
  "hands-on": Hammer,
  adaptable: Shuffle,
  organised: CalendarCheck,
};

export function About() {
  const [lead, ...rest] = profile.bio;
  return (
    <Section id="about" eyebrow="About Me" heading="Building with purpose.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20">
        <div className="max-w-2xl space-y-5 leading-relaxed text-fg-secondary">
          {lead ? <p className="text-lead text-fg">{lead}</p> : null}
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div>
          <h3 className="font-mono text-xs tracking-wide text-fg-muted uppercase">
            My approach
          </h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {profile.approach.map((item) => {
              const Icon = approachIcons[item.id];
              return (
                <li key={item.id} className="flex gap-4 py-5">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-accent-text"
                  />
                  <div>
                    <p className="font-semibold text-fg">{item.title}</p>
                    <p className="mt-1 text-sm text-fg-secondary">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
