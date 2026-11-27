import { Section } from "@/components/layout/Section";
import {
  ComingSoonPanel,
  ComingSoonTab,
  ProjectPanel,
  ProjectTab,
} from "@/components/projects/ExplorerPanels";
import {
  ExplorerTabs,
  type ExplorerItem,
} from "@/components/projects/ExplorerTabs";
import { projects } from "@/data/projects";
import { getExplorerSlots, type ExplorerSlot } from "@/lib/projects";
import type { Project } from "@/types/content";

function toItem(slot: ExplorerSlot): ExplorerItem {
  if (slot.kind === "project") {
    return {
      key: slot.project.id,
      tab: <ProjectTab project={slot.project} />,
      panel: <ProjectPanel project={slot.project} />,
    };
  }
  return {
    key: `coming-soon-${slot.position}`,
    tab: <ComingSoonTab position={slot.position} />,
    panel: <ComingSoonPanel position={slot.position} />,
  };
}

/**
 * The server renders every list item and panel; the client component only
 * tracks which one is selected.
 */
/** Exported for tests, which pass fixture projects. */
export function buildExplorerItems(list: readonly Project[]): ExplorerItem[] {
  return getExplorerSlots(list).map(toItem);
}

export function ProjectExplorer() {
  const items = buildExplorerItems(projects);
  return (
    <Section
      id="projects"
      eyebrow="Selected Projects"
      heading="Project Explorer"
      intro="Select a project to explore what I've built."
    >
      <ExplorerTabs items={items} label="Projects" />
    </Section>
  );
}
