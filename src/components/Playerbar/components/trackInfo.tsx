import { convertFileSrc } from "@tauri-apps/api/core";
import { Music } from "lucide-react";
import { TrackItem } from "../../../types/Track";

export interface TrackInfoProps {
  currentTrack: TrackItem | null;
}

export function TrackInfo({ currentTrack }: TrackInfoProps) {
  return (
    <div className="flex items-center gap-(--space-3) min-w-0">
      <div className="w-12 h-12 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) border border-(--color-border-subtle) shadow-sm flex items-center justify-center flex-none">
        {currentTrack?.artwork_path ? (
          <img
            className="w-full h-full object-cover"
            src={convertFileSrc(currentTrack.artwork_path)}
            alt={currentTrack.title}
          />
        ) : (
          <Music size={18} strokeWidth={1.6} className="text-(--color-text-muted)" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <div className="truncate text-(length:--text-base) font-medium text-(--color-text-primary)">
          {currentTrack?.title ?? "Nothing playing"}
        </div>
        <div className="truncate text-(length:--text-xs) text-(--color-text-muted)">
          {currentTrack?.artist ?? "Choose a track to begin listening"}
        </div>
      </div>
    </div>
  );
}
