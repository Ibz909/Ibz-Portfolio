import { technologies } from "@/data/skills";
import type { TechId } from "@/types/content";
import { TechIcon } from "./TechIcon";

/** A technology name with its logo. Rendered as a list item. */
export function TechTag({ id }: { id: TechId }) {
  return (
    <li className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface/60 px-3 text-sm text-fg-secondary">
      <TechIcon id={id} />
      {technologies[id].label}
    </li>
  );
}

export function TechTagList({
  ids,
  label,
}: {
  ids: readonly TechId[];
  label: string;
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {ids.map((id) => (
        <TechTag key={id} id={id} />
      ))}
    </ul>
  );
}
