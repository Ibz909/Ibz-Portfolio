import type { AboutMeCode } from "@/types/content";

/** Builds valid TypeScript source for the hero code window from profile data. */
export function buildAboutMeSource(code: AboutMeCode): string {
  const str = (value: string) => JSON.stringify(value);
  return [
    "const me = {",
    `  role: ${str(code.role)},`,
    "  focus: [",
    ...code.focus.map((item) => `    ${str(item)},`),
    "  ],",
    `  mindset: ${str(code.mindset)},`,
    "};",
  ].join("\n");
}
