"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProjectScreenshot } from "@/data/portfolio";

type Props = {
  screenshots?: ProjectScreenshot[];
  projectTitle: string;
};

export function ProjectScreenshots({ screenshots, projectTitle }: Props) {
  const items = screenshots ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const count = items.length;
  const hasMultiple = count > 1;

  const close = useCallback(() => {
    setActiveIndex(null);
    const trigger = triggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const showPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + count) % count
    );
  }, [count, hasMultiple]);

  const showNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % count));
  }, [count, hasMultiple]);

  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, hasMultiple, showNext, showPrev]);

  if (count === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line-strong bg-surface/50 px-6 py-10 text-center font-mono text-sm text-faint">
        {"// screenshots coming soon"}
      </div>
    );
  }

  const active = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div
        className={
          count === 1
            ? "grid grid-cols-1 gap-5"
            : "grid grid-cols-1 gap-5 md:grid-cols-2"
        }
      >
        {items.map((shot, i) => (
          <figure
            key={`${shot.src}-${i}`}
            className="flex flex-col gap-2.5 overflow-hidden rounded-xl border border-line bg-surface p-3"
          >
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(i);
              }}
              aria-label={`View screenshot ${i + 1} of ${count}: ${shot.alt}`}
              className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes={
                  count === 1
                    ? "(max-width: 1120px) 100vw, 1040px"
                    : "(max-width: 768px) 100vw, 500px"
                }
                className="object-contain p-2 transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </button>
            {shot.caption && (
              <figcaption className="px-1 font-mono text-xs text-muted">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {active &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot preview: ${active.alt}`}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col gap-3 rounded-xl border border-line-strong bg-bg p-3 shadow-2xl sm:p-4"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted">
                <span>
                  {hasMultiple && activeIndex !== null
                    ? `${activeIndex + 1} / ${count}`
                    : projectTitle}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={close}
                  aria-label="Close screenshot preview"
                  className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-line-strong px-3 text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Close (Esc)
                </button>
              </div>

              <div className="relative h-[68vh] w-full overflow-hidden rounded-lg border border-line bg-surface-2 sm:h-[74vh]">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="92vw"
                  priority
                  className="object-contain p-2"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="min-w-0 flex-1 font-mono text-xs text-soft">
                  {active.caption ?? active.alt}
                </p>
                {hasMultiple && (
                  <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous screenshot"
                      className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-line-strong px-3 text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next screenshot"
                      className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-line-strong px-3 text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
