import { useEffect, type CSSProperties } from "react";
import {
  Pause,
  Play,
  Volume2,
} from "lucide-react";
import { usePlayerStore } from "../../stores/playerStore";


const PLAY_ICON_SIZE = 18;
const TRANSPORT_ICON_SIZE = 16;



export function PlayerBar() {

  const current_track = usePlayerStore(
    (state) => state.current_track
  );

  const is_playing = usePlayerStore(
    (state) => state.is_playing
  );

  const current_time = usePlayerStore(
    (state) => state.current_time
  );

  const duration = usePlayerStore(
    (state) => state.duration
  );

  const progress = duration > 0
    ? (current_time / duration) * 100
    : 0;

  const progressStyle = {
    "--range-progress": `${progress}%`,
  } as CSSProperties;





  const volumeStyle = { "--range-progress": "100%" } as CSSProperties;

  function toggleMusicStatus(): void {
    console.log("dds")
  }


  function Controls(){

    return(
       <div className="flex flex-col items-center gap-1 min-w-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-content-center w-8.5 h-8.5 mx-1 rounded-full bg-(--color-accent) text-(--color-accent-contrast) transition-[background-color,opacity] duration-200 ease-in-out hover:not-disabled:bg-[#e0b47c] disabled:opacity-40 disabled:cursor-default"
            aria-label={is_playing ? "Pause" : "Play"}
            disabled={!current_track}
            onClick={toggleMusicStatus}
            
          >
            {is_playing ? (
              <Pause size={PLAY_ICON_SIZE} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Play
                size={PLAY_ICON_SIZE}
                strokeWidth={1.6}
                
                aria-hidden="true"
                className="translate-x-px"
              />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3 w-full">
          <input
            className="appearance-none w-full h-4 bg-transparent cursor-pointer disabled:cursor-default disabled:opacity-55 focus-visible:outline-offset-6
                       [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                       [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-(--color-text-primary) [&::-webkit-slider-thumb]:opacity-0 [&::-webkit-slider-thumb]:transition-opacity [&::-webkit-slider-thumb]:duration-200
                       [&::-moz-range-thumb]:w-2.5 [&::-moz-range-thumb]:h-2.5 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-(--color-text-primary) [&::-moz-range-thumb]:opacity-0 [&::-moz-range-thumb]:transition-opacity [&::-moz-range-thumb]:duration-200
                       hover:[&::-webkit-slider-thumb]:opacity-100 focus-visible:[&::-webkit-slider-thumb]:opacity-100 hover:[&::-moz-range-thumb]:opacity-100 focus-visible:[&::-moz-range-thumb]:opacity-100"
            type="range"
            min={0}
            step={0.1}
            max={duration || 1}
            value={Math.min(current_time, duration)}
            style={progressStyle}
            aria-label="Seek"
            disabled={!current_track || duration === 0}
          />
        </div>
      </div>
    )

  }


  return (
    <footer
      className="grid grid-cols-[minmax(0,1fr)_minmax(340px,1.6fr)_minmax(0,1fr)] items-center gap-6 h-[var(--layout-player-height)] px-6 bg-[var(--color-surface)] border-top border-solid border-t-[var(--color-border-subtle)] shadow-[var(--shadow-player)]"
      aria-label="Player"
    >
      {/* Track Identity */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-500 text-(--color-text-secondary)">
            {current_track?.title ?? "Nothing playing"}
          </span>
          <span className="overflow-hidden text-ellipsis whitespace-nowrap text-xs text-(--color-text-muted)">
            {current_track?.artist ?? "Choose a track to begin listening"}
          </span>
        </div>
      </div>

      <Controls/>     

      {/* Extras / Volume */}
      <div className="flex items-center justify-end gap-2">
        <Volume2
          className="text-[var(--color-text-muted)]"
          size={TRANSPORT_ICON_SIZE}
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <input
          className="appearance-none h-4 bg-transparent cursor-pointer disabled:cursor-default disabled:opacity-55 focus-visible:outline-offset-6 w-[84px] flex-none
                     [&::-webkit-slider-runnable-track]:h-[2px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-moz-range-track]:h-[2px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-accent)_var(--range-progress,0%),var(--color-border)_var(--range-progress,0%))]
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[10px] [&::-webkit-slider-thumb]:h-[10px] [&::-webkit-slider-thumb]:mt-[-4px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-text-primary)] [&::-webkit-slider-thumb]:opacity-0 [&::-webkit-slider-thumb]:transition-opacity [&::-webkit-slider-thumb]:duration-200
                     [&::-moz-range-thumb]:w-[10px] [&::-moz-range-thumb]:h-[10px] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--color-text-primary)] [&::-moz-range-thumb]:opacity-0 [&::-moz-range-thumb]:transition-opacity [&::-moz-range-thumb]:duration-200
                     hover:[&::-webkit-slider-thumb]:opacity-100 focus-visible:[&::-webkit-slider-thumb]:opacity-100 hover:[&::-moz-range-thumb]:opacity-100 focus-visible:[&::-moz-range-thumb]:opacity-100"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={1}
          style={volumeStyle}
          aria-label="Volume"
        />
      </div>
    </footer>
  );
}
