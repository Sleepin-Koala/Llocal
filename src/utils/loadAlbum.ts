import { AlbumSummary } from "../components/LibraryView/types/album";
import { TrackItem } from "../types/Track";


export function loadAlbums(tracks : TrackItem[]){
    const map = new Map<string, AlbumSummary>();


    for (const track of tracks) {
      const key = track.album_id ?? `${track.album}__${track.artist}`;
      const existing = map.get(key);

      if (existing) {
        existing.tracks.push(track);
        if (!existing.artwork_path && track.artwork_path) {
          existing.artwork_path = track.artwork_path;
        }
      } else {
        map.set(key, {
          key,
          title: track.album,
          artist: track.album_artist,
          artwork_path: track.artwork_path,
          tracks: [track],
        });
      }
    }


    return Array.from(map.values());
}