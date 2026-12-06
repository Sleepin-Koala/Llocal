import { Volume2 } from "lucide-react";
import { ChangeEvent, CSSProperties, useEffect, useState } from "react";
import { handleVolumeChange } from "../../../services/handlers";
import { usePlayerStore } from "../../../stores/playerStore";


export default function VolumeExtra() {


    const [ramVolume , setRawVolume] = useState(usePlayerStore.getState().volume)
    const volumeStyle = {
    "--range-progress": `${Math.round(ramVolume * 100)}%`,
  } as CSSProperties;


  function handleLocalVolumeChange(e : ChangeEvent<HTMLInputElement>) {
    setRawVolume(Number(e.target.value))
    handleVolumeChange(e)
  }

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
          value={ramVolume}
          onChange={handleLocalVolumeChange}
          style={volumeStyle}
          aria-label="Volume"
        />
      </div>
    )


  }