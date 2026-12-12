import { useMemo } from "react";
import { Disc3 } from "lucide-react";
import { convertFileSrc } from "@tauri-apps/api/core";
import { TracksStore } from "../../stores/music";
import { TrackItem } from "../../types/Track";
import { HandlePlay } from "../../services/handlers";
import {  loadAlbums } from "../../utils/loadAlbum";
import { AlbumSummary } from "../LibraryView/types/album";
import { usePlayerStore } from "../../stores/playerStore";


export default function AlbumsView() {

  const tracks = TracksStore((p) => p.musics);
  const updateQueue = usePlayerStore((p) => p.set_queue);
  const queue = usePlayerStore((p) => p.queue);
  const current_index = usePlayerStore((p) => p.current_index);
  const add_index = usePlayerStore((p) => p.add_index);

  const albums = useMemo<AlbumSummary[]>(() => {  return loadAlbums(tracks);}, [tracks]);


  if (albums.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-(--space-2) text-center">
        <Disc3 size={36} strokeWidth={1.4} className="text-(--color-text-muted)" aria-hidden="true" />
        <p className="text-(length:--text-sm) font-medium text-(--color-text-primary)">
          No albums yet
        </p>
        <p className="text-(length:--text-xs) text-(--color-text-muted)">
          Load a music folder in Library to see your albums here.
        </p>
      </div>
    );
  }


  function onAlbumClick(tracks : TrackItem[]){
    updateQueue(tracks)
    HandlePlay(tracks[0])
  }

  return (
    <div className="py-(--space-6)">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-(--space-4)">
        {albums.map((album) => (
          <button
            key={album.key}
            type="button"
            onClick={()=>onAlbumClick(album.tracks)}
            className="group flex flex-col text-left p-(--space-3) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border-subtle) transition-colors duration-200 hover:bg-(--color-surface-hover) hover:border-(--color-border)"
          >
            <div className="w-full aspect-square rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) mb-(--space-3) flex items-center justify-center">
              {album.artwork_path ? (
                <img
                  src={convertFileSrc(album.artwork_path)}
                  alt={album.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Disc3 size={32} strokeWidth={1.4} className="text-(--color-text-muted)" aria-hidden="true" />
              )}
            </div>
            <span className="w-full truncate text-(length:--text-base) font-medium text-(--color-text-primary) group-hover:text-(--color-accent) transition-colors">
              {album.title}
            </span>
            <span className="w-full truncate text-(length:--text-sm) text-(--color-text-secondary)">
              {album.artist}
            </span>
            <span className="mt-(--space-1) font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted)">
              {album.tracks.length} {album.tracks.length === 1 ? "track" : "tracks"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
