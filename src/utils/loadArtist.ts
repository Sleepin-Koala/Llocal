import { TrackItem } from "../types/Track";

export interface ArtistMatch {
  name: string;
  artwork_path: string | null;
  tracks: TrackItem[];
}

export function loadArtist(tracks : TrackItem[]){

    const map = new Map<string, ArtistMatch>();
    for (const track of tracks) {
      const existing = map.get(track.artist);
      if (existing) {
        existing.tracks.push(track);
        if (!existing.artwork_path && track.artwork_path) {
          existing.artwork_path = track.artwork_path;
        }
      } else {
        map.set(track.artist, {
          name: track.artist,
          artwork_path: track.artwork_path,
          tracks: [track],
        });
      }
    }

    return Array.from(map.values());

}