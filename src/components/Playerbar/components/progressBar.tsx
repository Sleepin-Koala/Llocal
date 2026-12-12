import { type CSSProperties } from "react";
import { TrackItem } from "../../../types/Track";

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
  const progressPercent =
    duration > 0 ? (Math.min(currentTime, duration) / duration) * 100 : 0;

  const progressStyle = {
    "--range-progress": `${progressPercent}%`,
  } as CSSProperties;

  return (
    <div className="flex justify-center gap-3 w-full">
      <input
        className="appearance-none w-[90%] h-4 bg-transparent cursor-pointer disabled:cursor-default disabled:opacity-55 focus-visible:outline-offset-6
                     [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-text-primary)] [&::-webkit-slider-thumb]:opacity-0 [&::-webkit-slider-thumb]:transition-opacity [&::-webkit-slider-thumb]:duration-200
                     [&::-moz-range-thumb]:w-2.5 [&::-moz-range-thumb]:h-2.5 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--color-text-primary)] [&::-moz-range-thumb]:opacity-0 [&::-moz-range-thumb]:transition-opacity [&::-moz-range-thumb]:duration-200
                     hover:[&::-webkit-slider-thumb]:opacity-100 focus-visible:[&::-webkit-slider-thumb]:opacity-100 hover:[&::-moz-range-thumb]:opacity-100 focus-visible:[&::-moz-range-thumb]:opacity-100"
        type="range"
        min={0}
        step={0.1}
        max={duration || 1}
        value={Math.min(currentTime, duration)}
        style={progressStyle}
        aria-label="Seek"
        disabled={!currentTrack || duration === 0}
        readOnly
      />
    </div>
  );
}
