import { buildAboutMeSource } from "@/lib/about-me-code";
import { highlightTypeScript } from "@/lib/highlight";
import type { AboutMeFact } from "@/types/content";

/**
 * The hero's `about-me.ts` window. The highlighted code is decorative for
 * assistive tech; the same facts are given as a plain description list.
 */
export async function CodeWindow({
  facts,
  filename = "about-me.ts",
}: {
  facts: readonly AboutMeFact[];
  filename?: string;
}) {
  // Trusted input: built from our own data and escaped by Shiki.
  const html = await highlightTypeScript(buildAboutMeSource(facts));

  return (
    <figure className="code-window overflow-hidden rounded-lg border border-line-strong bg-code-bg shadow-raised">
      <div className="flex items-center gap-3 border-b border-white/6 bg-code-chrome px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#f87171]/80" />
          <span className="size-2.5 rounded-full bg-[#fbbf24]/80" />
          <span className="size-2.5 rounded-full bg-[#34d399]/80" />
        </span>
        <figcaption className="font-mono text-xs text-[#a4b1c4]">
          {filename}
        </figcaption>
      </div>
      <div
        aria-hidden="true"
        className="px-4 py-5 font-mono text-[0.8125rem] leading-7 sm:px-5 sm:text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <dl className="sr-only">
        {facts.map((fact) => (
          <div key={fact.key}>
            <dt>{fact.label}</dt>
            <dd>
              {typeof fact.value === "string"
                ? fact.value
                : fact.value.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
