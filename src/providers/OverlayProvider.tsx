"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type OverlayId = "palette" | "terminal";

interface OverlayContextValue {
  open: OverlayId | null;
  openOverlay: (id: OverlayId) => void;
  closeOverlay: () => void;
  /** Moves focus back to whatever had it before the first overlay opened. */
  restoreFocus: () => void;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

/** Shared open/closed state for the command palette and terminal. */
export function OverlayProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<OverlayId | null>(null);
  const openRef = useRef<OverlayId | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const openOverlay = useCallback((id: OverlayId) => {
    // Switching from one overlay to the other keeps the original element.
    if (
      openRef.current === null &&
      document.activeElement instanceof HTMLElement
    ) {
      returnTo.current = document.activeElement;
    }
    openRef.current = id;
    setOpen(id);
  }, []);

  const closeOverlay = useCallback(() => {
    openRef.current = null;
    setOpen(null);
  }, []);

  const restoreFocus = useCallback(() => {
    // Read from a ref: the closing dialog may hold a stale render.
    if (openRef.current !== null) return;
    const target = returnTo.current;
    returnTo.current = null;
    if (target?.isConnected) target.focus();
  }, []);

  const value = useMemo(
    () => ({ open, openOverlay, closeOverlay, restoreFocus }),
    [open, openOverlay, closeOverlay, restoreFocus],
  );
  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay(): OverlayContextValue {
  const context = useContext(OverlayContext);
  if (!context)
    throw new Error("useOverlay must be used inside OverlayProvider");
  return context;
}
