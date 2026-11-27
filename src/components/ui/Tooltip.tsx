"use client";

import {
  useEffect,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

interface TooltipProps {
  label: ReactNode;
  /** Render prop so the trigger can receive the describedby id. */
  children: (props: { "aria-describedby"?: string }) => ReactElement;
  side?: "bottom" | "top";
}

/**
 * Shows on hover and keyboard focus, hides on leave, blur or Escape
 * (WCAG 1.4.13). The trigger keeps its own accessible name.
 */
export function Tooltip({ label, children, side = "bottom" }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={(event) =>
        event.target.matches(":focus-visible") && setOpen(true)
      }
      onBlur={() => setOpen(false)}
    >
      {children({ "aria-describedby": open ? id : undefined })}
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 rounded-sm border border-line-strong bg-surface-raised px-2 py-1 font-mono text-xs whitespace-nowrap text-fg-secondary shadow-raised transition-opacity duration-(--duration-fast) ${
          side === "bottom" ? "top-full mt-2" : "bottom-full mb-2"
        } ${open ? "opacity-100" : "opacity-0"}`}
        hidden={!open}
      >
        {label}
      </span>
    </span>
  );
}
