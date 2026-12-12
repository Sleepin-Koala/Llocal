import { convertFileSrc } from "@tauri-apps/api/core";
import { Music } from "lucide-react";
import { TrackItem } from "../../../types/Track";

export interface TrackInfoProps {
  currentTrack: TrackItem | null;
}

export function TrackInfo({ currentTrack }: TrackInfoProps) {
  return (
    <div className="flex items-center gap-3 min-w-[var(--layout-sidebar-width)] max-w-[var(--layout-sidebar-width)]">
      <div className="p-3 flex items-center gap-3 w-full min-w-0">
        <div className="w-12 h-12 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) flex items-center justify-center flex-none">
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
        <div className="gap-1 flex-col flex flex-1 min-w-0">
          <div className="overflow-hidden text-ellipsis whitespace-nowrap text-(length:--text-md) font-medium text-(--color-text-primary)">
            {currentTrack?.title ?? "Nothing playing"}
          </div>
          <div className="overflow-hidden text-ellipsis whitespace-nowrap text-(length:--text-sm) text-(--color-text-muted)">
            {currentTrack?.artist ?? "Choose a track to begin listening"}
          </div>
        </div>
      </div>
    </div>
  );
}
