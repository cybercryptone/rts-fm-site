"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * One-row, scroll-snapping carousel. Children are the slides; the track scrolls
 * natively (touch, trackpad, keyboard) and the arrows page it by one viewport.
 */
export default function LabelCarousel({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-elevated text-fg transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:text-fg";

  return (
    <div className="mt-12">
      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label="Label releases, scroll horizontally"
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth px-6 scroll-px-6 sm:-mx-10 sm:gap-4 sm:px-10 sm:scroll-px-10"
      >
        {children}
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" aria-label="Previous releases" onClick={() => page(-1)} disabled={!canPrev} className={arrow}>
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="Next releases" onClick={() => page(1)} disabled={!canNext} className={arrow}>
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
