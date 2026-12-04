import { TrackItem } from "../../../types/Track";

export interface TrackRowProps {
  track: TrackItem;
  isActive?: boolean;
  onPlay?: (track: TrackItem) => void;
  onToggleFavorite?: (id: string) => void;
  onOpenOptions?: (track: TrackItem) => void;
}

export interface TrackTableProps {
  tracks: TrackItem[];
  onPlay?: (track: TrackItem) => void;
  onOpenOptions?: (track: TrackItem) => void;
}