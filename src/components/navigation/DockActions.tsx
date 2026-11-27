"use client";

import { Command, Terminal } from "lucide-react";
import { useOverlay } from "@/providers/OverlayProvider";
import { Tooltip } from "@/components/ui/Tooltip";

const buttonClass =
  "inline-flex h-9 items-center justify-center gap-1 rounded-md border border-line-strong px-2.5 font-mono text-xs text-fg-secondary transition-colors hover:border-line-control hover:text-fg";

/** Command palette and terminal triggers. */
export function DockActions() {
  const { openOverlay } = useOverlay();
  return (
    <>
      <Tooltip label="Command palette (⌘K / Ctrl K)">
        {(describedBy) => (
          <button
            type="button"
            className={buttonClass}
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => openOverlay("palette")}
            {...describedBy}
          >
            <Command aria-hidden="true" className="size-3.5" />
            <span aria-hidden="true">K</span>
          </button>
        )}
      </Tooltip>
      <Tooltip label="Open terminal">
        {(describedBy) => (
          <button
            type="button"
            className={`${buttonClass} w-9 px-0`}
            aria-label="Open terminal"
            onClick={() => openOverlay("terminal")}
            {...describedBy}
          >
            <Terminal aria-hidden="true" className="size-4" />
          </button>
        )}
      </Tooltip>
    </>
  );
}
