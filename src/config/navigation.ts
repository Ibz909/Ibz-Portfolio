export type SectionId =
  "home" | "about" | "projects" | "experience" | "contact";

export interface NavSection {
  id: SectionId;
  /** Route-style label shown in the dock, e.g. "/about". */
  label: string;
  /** Plain-language name for screen readers and the command palette. */
  name: string;
}

/** Ordered to match the homepage scroll order. */
export const navSections: readonly NavSection[] = [
  { id: "home", label: "/home", name: "Home" },
  { id: "about", label: "/about", name: "About" },
  { id: "projects", label: "/projects", name: "Projects" },
  { id: "experience", label: "/experience", name: "Experience" },
  { id: "contact", label: "/contact", name: "Contact" },
];

/** Works from any route: on other pages it returns to the homepage section. */
export function sectionHref(id: SectionId): string {
  return `/#${id}`;
}
