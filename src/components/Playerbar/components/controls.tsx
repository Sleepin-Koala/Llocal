import { type ReactNode } from "react";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from "lucide-react";

export interface ControlsProps {
  hasTrack: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

interface ControlButtonItem {
  id: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
  isPrimary?: boolean;
  isActive?: boolean;
}

export function Controls({
  hasTrack,
  isPlaying,
  onTogglePlay,
  onNext = () => {},
  onPrevious = () => {},
}: ControlsProps) {
  const iconButtonClass =
    "inline-flex items-center justify-center w-8 h-8 rounded-full text-(--color-text-secondary) hover:text-(--color-text-primary) hover:bg-(--color-surface-hover) transition-colors duration-150 disabled:opacity-35 disabled:pointer-events-none cursor-pointer";
  const primaryButtonClass =
    "inline-flex items-center justify-center w-9 h-9 mx-1 rounded-full bg-(--color-accent) text-(--color-accent-contrast) shadow-sm transition-all duration-150 ease-out hover:not-disabled:bg-[#e3b57e] hover:not-disabled:scale-105 active:not-disabled:scale-95 disabled:opacity-35 disabled:cursor-default cursor-pointer";

  const controlButtons: ControlButtonItem[] = [
    {
      id: "shuffle",
      label: "Toggle shuffle",
      icon: <Shuffle size={16} strokeWidth={1.75} aria-hidden="true" />,
      onClick: () => {},
      isActive: false,
    },
    {
      id: "prev",
      label: "Previous track",
      icon: <SkipBack size={17} strokeWidth={1.75} aria-hidden="true" />,
      onClick: onPrevious,
    },
    {
      id: "play-pause",
      label: isPlaying ? "Pause" : "Play",
      icon: isPlaying ? (
        <Pause size={17} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Play size={17} strokeWidth={2} aria-hidden="true" className="translate-x-[1px]" />
      ),
      onClick: onTogglePlay,
      isPrimary: true,
    },
    {
      id: "next",
      label: "Next track",
      icon: <SkipForward size={17} strokeWidth={1.75} aria-hidden="true" />,
      onClick: onNext,
    },
    {
      id: "repeat",
      label: "Toggle repeat",
      icon: <Repeat size={16} strokeWidth={1.75} aria-hidden="true" />,
      onClick: () => {},
      isActive: false,
    },
  ];

  return (
    <div className="flex items-center justify-center gap-3">
      {controlButtons.map((btn) => (
        <button
          key={btn.id}
          type="button"
          onClick={btn.onClick}
          disabled={!hasTrack}
          aria-label={btn.label}
          className={
            btn.isPrimary
              ? primaryButtonClass
              : `${iconButtonClass} ${btn.isActive ? "text-(--color-accent)" : ""}`
          }
        >
          {btn.icon}
        </button>
      ))}
    </div>
  );
}
