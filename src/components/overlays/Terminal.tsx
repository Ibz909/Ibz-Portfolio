"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useThemeSwitch } from "@/hooks/useThemeSwitch";
import {
  MAX_INPUT,
  completeCommand,
  runCommand,
  type Line,
} from "@/lib/terminal/commands";
import { useOverlay } from "@/providers/OverlayProvider";
import { OverlayDialog } from "./OverlayDialog";

export const PROMPT = "visitor@ibz909:~$";

export interface TerminalEntry {
  id: number;
  /** The command typed, or undefined for the welcome message. */
  input?: string;
  lines: Line[];
}

export interface TerminalSession {
  entries: TerminalEntry[];
  history: string[];
}

const welcome = (): TerminalEntry => ({
  id: 0,
  lines: [
    { kind: "text", text: "Welcome to ibz909's terminal." },
    {
      kind: "text",
      text: "Type a command, or pick one to start:",
      tone: "muted",
    },
    { kind: "suggest", commands: ["help", "about", "projects"] },
  ],
});

export const newSession = (): TerminalSession => ({
  entries: [welcome()],
  history: [],
});

const toneClass = {
  muted: "text-fg-muted",
  error: "text-error",
  accent: "text-accent-text",
} as const;

interface TerminalProps {
  session: TerminalSession;
  onSessionChange: (session: TerminalSession) => void;
}

/**
 * A small command line over the site's content. Input is matched against a
 * fixed registry (see `runCommand`) and output is rendered as React text,
 * so nothing typed is ever executed or injected as HTML.
 */
export function Terminal({ session, onSessionChange }: TerminalProps) {
  const { open, openOverlay, closeOverlay } = useOverlay();
  const router = useRouter();
  const { switchTheme } = useThemeSwitch();
  const [input, setInput] = useState("");
  /** Position while browsing history with the arrow keys. */
  const [cursor, setCursor] = useState<number | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isOpen = open === "terminal";

  // When opened from the palette, the palette's focus trap is still
  // closing as the terminal mounts and can keep focus. Once its exit
  // animation is over, make sure the prompt has focus.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      const input = inputRef.current;
      if (
        input &&
        !input.closest("[role=dialog]")?.contains(document.activeElement)
      ) {
        input.focus();
      }
    }, 260);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Keep the newest output in view.
  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [session.entries, isOpen]);

  const execute = (raw: string) => {
    const command = raw.trim().slice(0, MAX_INPUT);
    setInput("");
    setCursor(null);
    if (!command) return;

    const history = [...session.history, command];
    const result = runCommand(command, history);
    const entry: TerminalEntry = {
      id: (session.entries.at(-1)?.id ?? 0) + 1,
      input: command,
      lines: result.lines,
    };

    const effect = result.effect;
    if (effect?.type === "clear") {
      onSessionChange({ entries: [], history });
      return;
    }
    onSessionChange({ entries: [...session.entries, entry], history });
    if (effect?.type === "theme") switchTheme(effect.theme);
    if (effect?.type === "navigate") {
      closeOverlay();
      router.push(effect.href);
    }
    inputRef.current?.focus();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    execute(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { history } = session;
    if (event.key === "ArrowUp" && history.length > 0) {
      event.preventDefault();
      const next =
        cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next] ?? "");
    } else if (event.key === "ArrowDown" && cursor !== null) {
      event.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next] ?? "");
      }
    } else if (event.key === "Tab" && !event.shiftKey) {
      const completion = completeCommand(input);
      // Only take over Tab when there's something to complete, so it
      // still moves focus otherwise (keyboard users must be able to leave).
      if (completion && completion !== input.trim()) {
        event.preventDefault();
        // Stop the dialog's focus trap from also moving focus.
        event.stopPropagation();
        setInput(completion);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      onSessionChange({ entries: [], history });
    }
  };

  const renderLine = (line: Line, key: number) => {
    switch (line.kind) {
      case "text":
        return (
          <p
            key={key}
            className={line.tone ? toneClass[line.tone] : "text-fg-secondary"}
          >
            {line.text}
          </p>
        );
      case "link":
        return (
          <p key={key}>
            {line.external ? (
              <a
                href={line.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-text underline underline-offset-4 hover:text-highlight"
              >
                {line.label} ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link
                href={line.href}
                onClick={closeOverlay}
                className="text-accent-text underline underline-offset-4 hover:text-highlight"
              >
                {line.label}
              </Link>
            )}
          </p>
        );
      case "rows":
        return (
          <dl
            key={key}
            className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-6 gap-y-0.5"
          >
            {line.rows.map(([term, detail]) => (
              <div key={term} className="contents">
                <dt className="text-accent-text">{term}</dt>
                <dd className="text-fg-secondary">{detail}</dd>
              </div>
            ))}
          </dl>
        );
      case "suggest":
        return (
          <div key={key} className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-fg-muted">Try:</span>
            {line.commands.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => execute(command)}
                className="inline-flex min-h-7 items-center rounded-sm border border-line-strong px-2.5 text-fg-secondary transition-colors hover:border-line-control hover:text-fg"
              >
                {command}
              </button>
            ))}
          </div>
        );
    }
  };

  return (
    <OverlayDialog
      open={isOpen}
      onOpenChange={(next) => (next ? openOverlay("terminal") : closeOverlay())}
      title="Terminal"
      description="Type help to list commands. Use the up and down arrows for history."
      placement="bottom"
      // The terminal stays dark in both themes, like the hero code window.
      className="dark w-[min(48rem,calc(100vw-2rem))] bg-code-bg text-fg-secondary"
    >
      <div className="flex items-center justify-between border-b border-line bg-code-chrome px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-control/60" />
          <span className="size-2.5 rounded-full bg-line-control/60" />
          <span className="size-2.5 rounded-full bg-line-control/60" />
        </span>
        <span className="font-mono text-xs text-fg-muted">
          ibz909 — terminal
        </span>
        <button
          type="button"
          onClick={closeOverlay}
          className="inline-flex h-7 items-center rounded-sm px-2 font-mono text-xs text-fg-muted transition-colors hover:text-fg"
        >
          esc<span className="sr-only"> — close terminal</span>
        </button>
      </div>
      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="h-[min(26rem,55dvh)] space-y-4 overflow-y-auto overscroll-contain p-4 font-mono text-[0.8125rem] leading-relaxed sm:p-5"
        onClick={(event) => {
          // Clicking empty space focuses the prompt, like a real terminal.
          if (event.target === event.currentTarget) inputRef.current?.focus();
        }}
      >
        {session.entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.input !== undefined ? (
              <p>
                <span className="text-success">{PROMPT}</span>{" "}
                <span className="text-fg">{entry.input}</span>
              </p>
            ) : null}
            {entry.lines.map(renderLine)}
          </div>
        ))}
      </div>
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-[0.8125rem] sm:px-5"
      >
        <label htmlFor="terminal-input" className="shrink-0 text-success">
          <span aria-hidden="true">{PROMPT}</span>
          <span className="sr-only">Command</span>
        </label>
        <input
          ref={inputRef}
          id="terminal-input"
          autoFocus
          value={input}
          maxLength={MAX_INPUT}
          onChange={(event) => {
            setInput(event.target.value);
            setCursor(null);
          }}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          className="min-w-0 flex-1 bg-transparent text-fg caret-accent-text outline-none"
        />
      </form>
    </OverlayDialog>
  );
}
