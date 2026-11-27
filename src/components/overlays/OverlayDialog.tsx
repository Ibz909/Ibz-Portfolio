"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useOverlay } from "@/providers/OverlayProvider";

interface OverlayDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name; visually hidden. */
  title: string;
  description?: string;
  placement: "top" | "bottom";
  className?: string;
  children: ReactNode;
}

const placements = {
  top: {
    className: "top-[max(1rem,12vh)]",
    from: { opacity: 0, y: -8, scale: 0.98 },
  },
  bottom: {
    className: "bottom-[max(1rem,4vh)]",
    from: { opacity: 0, y: 24, scale: 1 },
  },
} as const;

/**
 * A modal shell for the command palette and terminal. Radix handles the
 * focus trap, Escape, outside clicks, scroll locking and returning focus
 * to the trigger; Motion animates opacity and transform only, and
 * `MotionConfig reducedMotion="user"` drops the movement when asked.
 */
export function OverlayDialog({
  open,
  onOpenChange,
  title,
  description,
  placement,
  className = "",
  children,
}: OverlayDialogProps) {
  const { className: position, from } = placements[placement];
  const { restoreFocus } = useOverlay();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-bg-deep/70 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              // Radix warns without a description unless this is explicitly unset.
              {...(description ? {} : { "aria-describedby": undefined })}
              onCloseAutoFocus={(event) => {
                // Radix only returns focus to its own Trigger. These overlays
                // open from several places, so return it to the opener,
                // unless the other overlay has just taken over.
                event.preventDefault();
                restoreFocus();
              }}
            >
              <motion.div
                className={`fixed left-1/2 z-50 w-[min(40rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-line-strong shadow-raised outline-none ${position} ${className}`}
                initial={{ ...from, x: "-50%" }}
                animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
                exit={{ ...from, x: "-50%" }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Dialog.Title className="sr-only">{title}</Dialog.Title>
                {description ? (
                  <Dialog.Description className="sr-only">
                    {description}
                  </Dialog.Description>
                ) : null}
                {children}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
