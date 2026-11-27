"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type OverlayId = "palette" | "terminal";

interface OverlayContextValue {
  open: OverlayId | null;
  openOverlay: (id: OverlayId) => void;
  closeOverlay: () => void;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

/** Shared open/closed state for the command palette and terminal. */
export function OverlayProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<OverlayId | null>(null);
  const openOverlay = useCallback((id: OverlayId) => setOpen(id), []);
  const closeOverlay = useCallback(() => setOpen(null), []);
  const value = useMemo(
    () => ({ open, openOverlay, closeOverlay }),
    [open, openOverlay, closeOverlay],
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
