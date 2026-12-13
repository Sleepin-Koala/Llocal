import { type CSSProperties } from "react";
import { TrackItem } from "../../../types/Track";
import { formatDuration } from "../../../utils/format";

export interface ProgressBarProps {
  currentTrack: TrackItem | null;
  duration: number;
  currentTime: number;
}

export function ProgressBar({
  currentTrack,
  duration,
  currentTime,
}: ProgressBarProps) {
  const safeDuration = duration > 0 ? duration : 0;
  const clampedTime = safeDuration > 0 ? Math.min(currentTime, safeDuration) : 0;
  const progressPercent = safeDuration > 0 ? (clampedTime / safeDuration) * 100 : 0;

  const progressStyle = {
    "--range-progress": `${progressPercent}%`,
  } as CSSProperties;

  const timeLabelClass =
    "w-9 font-(family-name:--font-mono) text-(length:--text-2xs) tabular-nums text-(--color-text-muted) select-none";

  return (
    <div className="group/progress flex items-center gap-(--space-2) w-full">
      <span className={`${timeLabelClass} text-right`}>
        {formatDuration(currentTrack ? clampedTime : null)}
      </span>

      <input
        className="appearance-none flex-1 h-4 bg-transparent cursor-pointer disabled:cursor-default disabled:opacity-45 focus-visible:outline-offset-4
                     [&::-webkit-slider-runnable-track]:h-[3px] group-hover/progress:[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:transition-[height] [&::-webkit-slider-runnable-track]:duration-150
                     [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-moz-range-track]:h-[3px] group-hover/progress:[&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full
                     [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:-mt-[3.5px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-(--color-text-primary) [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:opacity-0 [&::-webkit-slider-thumb]:transition-opacity [&::-webkit-slider-thumb]:duration-150
                     [&::-moz-range-thumb]:w-2.5 [&::-moz-range-thumb]:h-2.5 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-(--color-text-primary) [&::-moz-range-thumb]:opacity-0 [&::-moz-range-thumb]:transition-opacity [&::-moz-range-thumb]:duration-150
                     group-hover/progress:[&::-webkit-slider-thumb]:opacity-100 focus-visible:[&::-webkit-slider-thumb]:opacity-100
                     group-hover/progress:[&::-moz-range-thumb]:opacity-100 focus-visible:[&::-moz-range-thumb]:opacity-100"
        type="range"
        min={0}
        step={0.1}
        max={safeDuration || 1}
        value={clampedTime}
        style={progressStyle}
        aria-label="Seek"
        disabled={!currentTrack || safeDuration === 0}
        readOnly
      />

      <span className={`${timeLabelClass} text-left`}>
        {formatDuration(currentTrack ? safeDuration : null)}
      </span>
    </div>
  );
}
