import { usePlayerStore } from "../../stores/playerStore";
import LeftControls from "./components/leftControls";
import { Controls } from "./components/mainControls";
import { ProgressBar } from "./components/progressBar";
import { TrackInfo } from "./components/trackInfo";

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
      className="col-span-2 grid grid-cols-[minmax(180px,1fr)_minmax(0,520px)_minmax(180px,1fr)] items-center gap-(--space-4) h-(--layout-player-height) w-full px-(--space-6) bg-(--color-surface)/90 backdrop-blur-md border-t border-(--color-border-subtle)"
      aria-label="Player"
    >
      <TrackInfo currentTrack={currentTrack} />

      <div className="flex flex-col items-center justify-center gap-1 w-full min-w-0">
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

      <div className="flex items-center justify-end">
        <LeftControls />
      </div>
    </footer>
  );
}
