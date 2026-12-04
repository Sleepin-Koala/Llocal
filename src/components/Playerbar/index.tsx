import { ChangeEvent, type CSSProperties } from "react";
import { usePlayerStore } from "../../stores/playerStore";
import { convertFileSrc } from "@tauri-apps/api/core";
import { Pause, Play, Volume2 } from "lucide-react";

interface PlayerBarProps {
  onTogglePlay: () => void,
  isPlaying: boolean,
  duration: number,
  current_time: number,
  onChangeVolume : (e: ChangeEvent<HTMLInputElement>) =>void,
  volume : Number
}


export function PlayerBar({
  onTogglePlay,
  isPlaying,
  duration,
  current_time,
  onChangeVolume,
  volume

}: PlayerBarProps) {
  const {
    current_track } = usePlayerStore();

  const progressPercent =
    duration > 0 ? (Math.min(current_time, duration) / duration) * 100 : 0;

  const progressStyle = {
    "--range-progress": `${progressPercent}%`,
  } as CSSProperties;

  const volumeStyle = {
    "--range-progress": `${Math.round(volume * 100)}%`,
  } as CSSProperties;





  function TrackInfo() {

    return (
      <div className="flex gap-3 min-w-[var(--layout-sidebar-width)]">
        <div className="p-3 flex w-full">
          <div>
            {current_track != null ? <img height={64} width={64} src={convertFileSrc(current_track.artwork_path)} /> :
              <canvas height={64} width={64}></canvas>}
          </div>
          <div className="p-3 gap-1.5 flex-col flex-1">
            <div className="overflow-hidden text-ellipsis whitespace-nowrap text-lg text-[var(--color-text-secondary)]]">
              {current_track?.title ?? "Nothing playing"}

            </div>
            <div className="overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-medium  text-[var(--color-text-muted)]">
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

  function Controls() {



    return (
      <div className="flex justify-center gap-2">
        <button
          type="button"
          className="inline-flex items-center justify-center w-8.5 h-8.5 mx-1 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] transition-[background-color,opacity] duration-200 ease-in-out hover:not-disabled:bg-[#e0b47c] disabled:opacity-40 disabled:cursor-default"
          aria-label={"calmos"}
          disabled={!current_track}
          onClick={onTogglePlay}
        >
          {isPlaying ? (
            <Pause size={11} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Play
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className="translate-x-px"
            />
          )}
        </button>
      </div>
    )
  }

  function VolumeExtra() {

    return (
      <div className="flex items-center  justify-center gap-2">
        <Volume2
          className="text-[var(--color-text-muted)]"
          size={18}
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
          value={volume}
          onChange={onChangeVolume}
          style={volumeStyle}
          aria-label="Volume"
        />
      </div>
    )


  }

  return (
    <footer
      className="flex w-screen gap-3 px-3 "
      aria-label="Player"
    >
      <TrackInfo />
      <div className="flex flex-col items-center flex-1 w-full justify-center">
        <Controls />
        <ProgressBar />
      </div>

      <VolumeExtra />

    </footer>
  );
}
