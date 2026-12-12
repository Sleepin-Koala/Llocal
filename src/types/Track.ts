
export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  album_artist : string;
  album_id: string | null;
  duration_secs: number;
  file_path: string;
  artwork_path: string | null; 
}
