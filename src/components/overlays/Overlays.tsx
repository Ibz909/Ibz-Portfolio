"use client";

import { MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { useOverlay } from "@/providers/OverlayProvider";
import { CommandPalette } from "./CommandPalette";
import { Terminal, newSession, type TerminalSession } from "./Terminal";

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

/**
 * Mounts the palette and terminal, and listens for ⌘K / Ctrl K. The
 * shortcut is ignored while typing in a form field, except inside the
 * palette itself, where it closes it.
 */
export function Overlays() {
  const { open, openOverlay, closeOverlay } = useOverlay();
  // Kept here so terminal history survives closing and reopening.
  const [session, setSession] = useState<TerminalSession>(newSession);

  // A small note for anyone who opens the developer console.
  useEffect(() => {
    console.info(
      "%cHello, fellow developer.%c\nThe source is on GitHub, and there's a terminal behind the >_ button. Try `help`.",
      "font-weight:600",
      "",
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") return;
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey)
        return;
      if (open === "palette") {
        event.preventDefault();
        closeOverlay();
        return;
      }
      if (isEditable(event.target)) return;
      event.preventDefault();
      openOverlay("palette");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openOverlay, closeOverlay]);

  return (
    // "user" keeps fades but drops movement under prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <CommandPalette />
      <Terminal session={session} onSessionChange={setSession} />
    </MotionConfig>
  );
}
