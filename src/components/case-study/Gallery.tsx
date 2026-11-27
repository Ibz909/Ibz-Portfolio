"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ProjectScreenshot } from "@/types/content";

interface GalleryProps {
  title: string;
  screenshots: readonly ProjectScreenshot[];
}

const controlClass =
  "inline-flex size-10 items-center justify-center rounded-md border border-line-strong bg-surface text-fg-secondary transition-colors hover:border-line-control hover:text-fg disabled:opacity-40";

/**
 * Screenshots in one justified row (each flexes by its aspect ratio, so
 * they share a height). Each opens a full-screen view in a native
 * `<dialog>`, which traps focus, closes on Escape and returns focus to the
 * thumbnail. Arrow keys move between shots.
 */
export function Gallery({ title, screenshots }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const count = screenshots.length;
  const current = screenshots[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <>
      <ul className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {screenshots.map((shot, i) => {
          const portrait = shot.height > shot.width;
          return (
            <li
              key={shot.src}
              style={{ flexGrow: shot.width / shot.height, flexBasis: 0 }}
              className={portrait ? "max-w-60 sm:max-w-none" : ""}
            >
              <figure>
                <button
                  type="button"
                  onClick={() => open(i)}
                  className="group relative block w-full overflow-hidden rounded-lg border border-line-strong bg-bg-deep"
                  style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                  aria-label={`View larger: ${shot.caption ?? shot.alt}`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes={
                      portrait
                        ? "(min-width: 640px) 20vw, 240px"
                        : "(min-width: 640px) 40vw, 100vw"
                    }
                    className="object-cover object-top transition-transform duration-(--duration-slow) ease-(--ease-out-soft) group-hover:scale-[1.015]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md bg-bg/80 text-fg opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="size-4" />
                  </span>
                </button>
                {shot.caption ? (
                  <figcaption className="mt-3 text-sm text-fg-muted">
                    {shot.caption}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title} screenshots`}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          // A click on the backdrop (the dialog itself) closes it.
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-fg backdrop:bg-bg-deep/95 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs text-fg-muted" aria-live="polite">
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
                <span className="sr-only">
                  Screenshot {index + 1} of {count}
                  {current.caption ? `: ${current.caption}` : ""}
                </span>
              </p>
              <button
                type="button"
                onClick={close}
                className={controlClass}
                aria-label="Close"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div
              className="relative min-h-0 flex-1"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"
                loading="eager"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={count < 2}
                className={controlClass}
                aria-label="Previous screenshot"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <p className="text-center text-sm text-fg-secondary">
                {current.caption}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={count < 2}
                className={controlClass}
                aria-label="Next screenshot"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
