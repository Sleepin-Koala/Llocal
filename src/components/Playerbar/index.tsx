import { usePlayerStore } from "../../stores/playerStore";
import { Controls } from "./components/controls";
import { ProgressBar } from "./components/progressBar";
import { TrackInfo } from "./components/trackInfo";
import VolumeExtra from "./components/VolumeExtra";

export interface PlayerBarProps {
  onTogglePlay: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  isPlaying: boolean;
  duration: number;
  current_time: number;
}

export function PlayerBar({
  onTogglePlay,
  onNext,
  onPrevious,
  isPlaying,
  duration,
  current_time,
}: PlayerBarProps) {
  const currentTrack = usePlayerStore((s) => s.current_track);

  return (
    <footer
      className="col-span-2 flex items-center w-full gap-3 px-4 bg-(--color-bg) border-t border-(--color-border-subtle)"
      aria-label="Player"
    >
      <TrackInfo currentTrack={currentTrack} />
      <div className="flex flex-col items-center flex-1 w-full justify-center">
        <Controls
          hasTrack={currentTrack !== null}
          isPlaying={isPlaying}
          onTogglePlay={onTogglePlay}
          onNext={onNext}
          onPrevious={onPrevious}
        />
        <ProgressBar
          currentTrack={currentTrack}
          duration={duration}
          currentTime={current_time}
        />
      </div>

      <VolumeExtra />
    </footer>
  );
}
