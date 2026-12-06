import { type CSSProperties } from "react";
import { usePlayerStore } from "../../stores/playerStore";
import { convertFileSrc } from "@tauri-apps/api/core";
import { Music, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from "lucide-react";
import VolumeExtra from "./components/VolumeExtra";

interface PlayerBarProps {
  onTogglePlay: () => void,
  isPlaying: boolean,
  duration: number,
  current_time: number,
}


export function PlayerBar({
  onTogglePlay,
  isPlaying,
  duration,
  current_time,
}: PlayerBarProps) {
  const {
    current_track } = usePlayerStore();

  const progressPercent =
    duration > 0 ? (Math.min(current_time, duration) / duration) * 100 : 0;

  const progressStyle = {
    "--range-progress": `${progressPercent}%`,
  } as CSSProperties;

  





  function TrackInfo() {

    return (
      <div className="flex items-center gap-3 min-w-[var(--layout-sidebar-width)] max-w-[var(--layout-sidebar-width)]">
        <div className="p-3 flex items-center gap-3 w-full min-w-0">
          <div className="w-12 h-12 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) flex items-center justify-center flex-none">
            {current_track?.artwork_path ? (
              <img
                className="w-full h-full object-cover"
                src={convertFileSrc(current_track.artwork_path)}
                alt={current_track.title}
              />
            ) : (
              <Music size={18} strokeWidth={1.6} className="text-(--color-text-muted)" aria-hidden="true" />
            )}
          </div>
          <div className="gap-1 flex-col flex flex-1 min-w-0">
            <div className="overflow-hidden text-ellipsis whitespace-nowrap text-(length:--text-md) font-medium text-(--color-text-primary)">
              {current_track?.title ?? "Nothing playing"}

            </div>
            <div className="overflow-hidden text-ellipsis whitespace-nowrap text-(length:--text-sm) text-(--color-text-muted)">
              {current_track?.artist ?? "Choose a track to begin listening"}

            </div>
          </div>
        </div>
      </div>)
  }

  function ProgressBar() {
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
          value={Math.min(current_time, duration)}
          style={progressStyle}
          aria-label="Seek"
          disabled={!current_track || duration === 0}
          readOnly
        />
      </div>

    )
  }

function Controls({
}) {
  const iconButtonClass =
    "inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-white/5 transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none cursor-pointer";

  return (
    <div className="flex items-center justify-center gap-4">
      {/* Shuffle */}
      <button
        type="button"
        onClick={()=>null}
        disabled={!current_track}
        aria-label="Toggle shuffle"
        className={`${iconButtonClass} ${false ? "text-[#d9a66c]" : ""}`}
      >
        <Shuffle size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {/* Previous Track */}
      <button
        type="button"
        onClick={()=>null}
        disabled={!current_track}
        aria-label="Previous track"
        className={iconButtonClass}
      >
        <SkipBack size={17} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {/* Play / Pause (Squircle Accent Button) */}
      <button
        type="button"
        onClick={onTogglePlay}
        disabled={!current_track}
        aria-label={isPlaying ? "Pause" : "Play"}
        className="inline-flex items-center justify-center w-10 h-11 mx-1 rounded-[14px] bg-[#d9a66c] text-[#18181b] shadow-sm transition-all duration-200 ease-in-out hover:not-disabled:bg-[#e3b57e] hover:not-disabled:scale-105 active:not-disabled:scale-95 disabled:opacity-40 disabled:cursor-default cursor-pointer"
      >
        {isPlaying ? (
          <Pause size={17} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Play
            size={17}
            strokeWidth={2}
            aria-hidden="true"
            className="translate-x-[1px]"
          />
        )}
      </button>

      {/* Next Track */}
      <button
        type="button"
        onClick={()=>null}
        disabled={!current_track}
        aria-label="Next track"
        className={iconButtonClass}
      >
        <SkipForward size={17} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {/* Repeat */}
      <button
        type="button"
        onClick={()=>null}
        disabled={!current_track}
        aria-label="Toggle repeat"
        className={`${iconButtonClass} ${"rdd" !== "off" ? "text-[#d9a66c]" : ""}`}
      >
        <Repeat size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

  

  return (
    <footer
      className="col-span-2 flex items-center w-full gap-3 px-4 bg-(--color-bg) border-t border-(--color-border-subtle)"
      aria-label="Player"
    >
      <TrackInfo />
      <div className="flex flex-col items-center flex-1 w-full justify-center">
        <Controls />
        <ProgressBar />
      </div>

      <VolumeExtra/>

    </footer>
  );
}
