import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { technologies } from "@/data/skills";
import type { AboutMeFact } from "@/types/content";

/**
 * The facts in the hero's `about-me.ts` window, in display order. Degree
 * and learning come from education and skills data, so they can't drift
 * from the rest of the site. Empty facts are left out.
 */
export function getAboutMeFacts(): AboutMeFact[] {
  const degree = education[0];
  const learning = Object.values(technologies)
    .filter((tech) => tech.contexts?.includes("exploring"))
    .map((tech) => tech.label);
  const { stack, mindset, openTo } = profile.aboutMeCode;

  const facts: (AboutMeFact | false)[] = [
    !!degree && {
      key: "degree",
      label: "Degree",
      value: `${degree.degree} ${degree.subject}, ${degree.institution}`,
    },
    stack.length > 0 && {
      key: "stack",
      label: "Main stack",
      value: stack.map((id) => technologies[id].label),
    },
    learning.length > 0 && {
      key: "learning",
      label: "Currently learning",
      value: learning.length === 1 ? (learning[0] ?? "") : learning,
    },
    { key: "mindset", label: "Mindset", value: mindset },
    { key: "openTo", label: "Open to", value: openTo },
  ];
  return facts.filter((fact): fact is AboutMeFact => fact !== false);
}

/** Builds valid TypeScript source for the code window from the facts. */
export function buildAboutMeSource(facts: readonly AboutMeFact[]): string {
  const str = (value: string) => JSON.stringify(value);
  const lines = facts.map(({ key, value }) =>
    typeof value === "string"
      ? `  ${key}: ${str(value)},`
      : `  ${key}: [${value.map(str).join(", ")}],`,
  );
  return ["const me = {", ...lines, "};"].join("\n");
}
