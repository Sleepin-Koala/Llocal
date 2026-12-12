import { TrackItem } from "../../../types/Track";

export interface AlbumSummary {
  key: string;
  title: string;
  artist: string;
  artwork_path: string | null;
  tracks: TrackItem[];
}