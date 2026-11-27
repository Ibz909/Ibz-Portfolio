import { formatIsoDate } from "@/lib/dates";
import type { ChangelogEntry } from "@/types/content";

const groups = [
  { key: "added", label: "Added" },
  { key: "improved", label: "Improved" },
  { key: "fixed", label: "Fixed" },
] as const;

/** Releases newest first. Empty until the site's first real release. */
export function ChangelogList({
  entries,
}: {
  entries: readonly ChangelogEntry[];
}) {
  if (entries.length === 0) {
    return (
      <p className="max-w-2xl leading-relaxed text-fg-secondary">
        Nothing to list yet. The changelog starts with version 1.0.0, when the
        site launches.
      </p>
    );
  }

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ol className="max-w-3xl space-y-14">
      {sorted.map((entry) => (
        <li
          key={entry.version}
          className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10"
        >
          <div className="font-mono text-sm">
            <p className="text-accent-text">v{entry.version}</p>
            <p className="mt-1 text-fg-muted">
              <time dateTime={entry.date}>{formatIsoDate(entry.date)}</time>
            </p>
          </div>
          <article aria-labelledby={`v${entry.version}-title`}>
            <h2
              id={`v${entry.version}-title`}
              className="text-xl font-semibold tracking-tight"
            >
              {entry.title}
            </h2>
            {groups.map(({ key, label }) => {
              const items = entry[key];
              if (!items?.length) return null;
              return (
                <div key={key} className="mt-5">
                  <h3 className="text-sm font-medium text-fg">{label}</h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-fg-secondary marker:text-line-control">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </article>
        </li>
      ))}
    </ol>
  );
}
