"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface ExplorerItem {
  key: string;
  /** Content of the list button (server-rendered). */
  tab: ReactNode;
  /** Content of the preview panel (server-rendered). */
  panel: ReactNode;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Accessible tabs: the list is the primary control, with arrow keys,
 * Home/End, and previous/next buttons. Every panel is rendered and stacked
 * in one grid cell, so switching never changes the section's height.
 */
export function ExplorerTabs({
  items,
  label,
}: {
  items: ExplorerItem[];
  label: string;
}) {
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const count = items.length;

  // Keep the selected item visible inside the list without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[selected];
    if (!list || !tab) return;
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = tab;
    const inset = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    if (
      offsetLeft - inset < list.scrollLeft ||
      offsetLeft + offsetWidth > list.scrollLeft + list.clientWidth
    ) {
      list.scrollTo({ left: offsetLeft - inset });
    }
    if (
      offsetTop < list.scrollTop ||
      offsetTop + offsetHeight > list.scrollTop + list.clientHeight
    ) {
      list.scrollTo({ top: offsetTop - 8 });
    }
  }, [selected]);

  function select(index: number, focus = false) {
    const next = (index + count) % count;
    setSelected(next);
    if (focus) tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, number> = {
      ArrowDown: selected + 1,
      ArrowRight: selected + 1,
      ArrowUp: selected - 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: count - 1,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  }

  const stepButton =
    "inline-flex size-10 items-center justify-center rounded-md border border-line-strong text-fg-secondary transition-colors hover:border-line-control hover:text-fg";

  return (
    <div>
      <div className="mb-5 flex items-center justify-end gap-3">
        <p className="font-mono text-sm text-fg-muted">
          <span aria-hidden="true">
            {pad(selected + 1)} / {pad(count)}
          </span>
          <span className="sr-only">
            Project {selected + 1} of {count}
          </span>
        </p>
        <button
          type="button"
          className={stepButton}
          onClick={() => select(selected - 1)}
          aria-label="Previous project"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          className={stepButton}
          onClick={() => select(selected + 1)}
          aria-label="Next project"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-8">
        <div className="lg:rounded-lg lg:border lg:border-line-strong lg:bg-surface/60 lg:p-3">
          <p
            aria-hidden="true"
            className="mb-3 hidden px-2 pt-1 text-sm font-medium text-fg-muted lg:block"
          >
            Select a project
          </p>
          <div
            ref={listRef}
            role="tablist"
            aria-label={label}
            className="relative -mx-(--gutter) flex snap-x scroll-px-(--gutter) gap-2 overflow-x-auto px-(--gutter) pb-2 lg:mx-0 lg:max-h-[26rem] lg:scroll-px-0 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:pb-0"
          >
            {items.map((item, index) => {
              const isSelected = index === selected;
              return (
                <button
                  key={item.key}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel-${index}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={onKeyDown}
                  data-selected={isSelected}
                  className="group relative flex w-[18.5rem] shrink-0 snap-start items-center gap-3 rounded-md border border-transparent p-3 text-left transition-colors duration-(--duration-fast) hover:bg-accent-softer data-[selected=true]:border-accent/60 data-[selected=true]:bg-accent-soft lg:w-full"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
                  />
                  {item.tab}
                  <ChevronRight
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-fg-muted transition-[transform,color] group-data-[selected=true]:translate-x-0.5 group-data-[selected=true]:text-accent-text"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid">
          {items.map((item, index) => {
            const isSelected = index === selected;
            return (
              <div
                key={item.key}
                role="tabpanel"
                id={`${baseId}-panel-${index}`}
                aria-labelledby={`${baseId}-tab-${index}`}
                aria-hidden={!isSelected}
                inert={!isSelected}
                tabIndex={isSelected ? 0 : -1}
                className={`col-start-1 row-start-1 rounded-lg transition-[opacity,visibility] duration-(--duration-slow) ease-(--ease-out-soft) ${
                  isSelected
                    ? "opacity-100"
                    : "pointer-events-none invisible opacity-0"
                }`}
              >
                {item.panel}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
