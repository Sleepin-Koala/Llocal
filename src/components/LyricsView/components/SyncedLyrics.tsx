import { useEffect, useRef } from "react";
import { usePlayerStore } from "../../../stores/playerStore";
import { SyncedLyricsProps } from "../types";

const SCROLL_DURATION_MS = 550;

export function SyncedLyrics({ data }: SyncedLyricsProps) {
  const currentPositionMs = usePlayerStore((p) => p.current_time * 1000);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeLineRef = useRef<HTMLDivElement | null>(null);

  let activeIdx = -1;
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] <= currentPositionMs) activeIdx = i;
  }

  function EasingScrollIntoView() {
    const container = containerRef.current;
    const activeEl = activeLineRef.current;
    if (!container || !activeEl) return;

    const startTop = container.scrollTop;
    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2;
    const distance = targetTop - startTop;
    if (Math.abs(distance) < 1) return;

    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / SCROLL_DURATION_MS, 1);
      // Cubic ease-out: glides fast at first, then settles gently in the center
      const eased = 1 - Math.pow(1 - progress, 3);
      container.scrollTop = startTop + distance * eased;

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }

  useEffect(() => {
    return EasingScrollIntoView();
  }, [activeIdx]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-y-auto px-(--space-6)"
    >
      <div className="flex flex-col items-center gap-4 py-[42vh] text-2xl text-center font-bold">
        {data.map(([timestamp, text], index) => {
          const isActive = index === activeIdx;
          const isEmptyBreak = text.trim() === "";
          const distance = activeIdx >= 0 ? Math.abs(index - activeIdx) : index + 1;

          const blurClass = isActive
            ? "opacity-100 scale-105 text-(--color-text-primary)"
            : distance <= 2
              ? "opacity-55 scale-95 text-(--color-text-muted)"
              : "opacity-30 scale-95 blur-[0.6px] text-(--color-text-muted)";

          return (
            <div
              key={`${timestamp}-${index}`}
              ref={isActive ? activeLineRef : null}
              className={`max-w-2xl transition-all duration-300 ease-out origin-center ${blurClass}`}
            >
              {isEmptyBreak ? (
                <span className="inline-flex items-center gap-2 py-1 text-(--color-accent)/80">
                  ♪♪♪
                </span>
              ) : (
                text
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
