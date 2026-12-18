import { FormEvent, useMemo, useState } from "react";
import { Disc3, Mic2, Music, Search, X } from "lucide-react";
import { convertFileSrc } from "@tauri-apps/api/core";
import { TracksStore } from "../../stores/music";
import { usePlayerStore } from "../../stores/playerStore";
import { HandlePlay, handleGroupTrack } from "../../services/handlers";
import { TrackItem } from "../../types/Track";
import { formatDuration } from "../../utils/format";
import { loadAlbums } from "../../utils/loadAlbum";
import { AlbumSummary } from "../LibraryView/types/album";
import { ArtistMatch, loadArtist } from "../../utils/loadArtist";




function EmptyQueryView({length } : {length : number}){
    return(
        <div className="flex flex-col items-center justify-center py-(--space-12) gap-(--space-2) text-center">
          <Search size={32} strokeWidth={1.4} className="text-(--color-text-muted)" aria-hidden="true" />
          <p className="text-(length:--text-md) font-medium text-(--color-text-primary)">
            Search your library
          </p>
          <p className="text-(length:--text-sm) text-(--color-text-muted)">
            Find songs, albums, and artists across {length} tracks.
          </p>
        </div>
    )
}


function SongSection({matchingSongs , current_song_id} : {matchingSongs : TrackItem[] , current_song_id : string | undefined}){

    return (
        <section className="flex flex-col gap-(--space-3) p-(--space-4) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border-subtle)">
            <div className="flex items-center justify-between">
              <h2 className="font-(family-name:--font-mono) text-(length:--text-2xs) uppercase tracking-(--tracking-wider) text-(--color-text-muted)">
                Songs
              </h2>
              <span className="font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted)">
                {matchingSongs.length}
              </span>
            </div>

            {matchingSongs.length === 0 ? (
              <p className="py-(--space-4) text-(length:--text-sm) text-(--color-text-muted)">
                No matching songs
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {matchingSongs.slice(0, 12).map((track) => {
                  const isActive = track.id === current_song_id;
                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => HandlePlay(track)}
                        className={`w-full flex items-center gap-(--space-3) p-(--space-2) rounded-(--radius-sm) text-left transition-colors cursor-pointer ${
                          isActive
                            ? "bg-(--color-accent-soft)"
                            : "hover:bg-(--color-surface-hover)"
                        }`}
                      >
                        <div className="w-9 h-9 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) flex items-center justify-center flex-none">
                          {track.artwork_path ? (
                            <img
                              src={convertFileSrc(track.artwork_path)}
                              alt={track.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Music size={15} strokeWidth={1.6} className="text-(--color-text-muted)" aria-hidden="true" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div
                            className={`truncate text-(length:--text-base) font-medium ${
                              isActive ? "text-(--color-accent)" : "text-(--color-text-primary)"
                            }`}
                          >
                            {track.title}
                          </div>
                          <div className="truncate text-(length:--text-xs) text-(--color-text-secondary)">
                            {track.artist}
                          </div>
                        </div>
                        <span className="font-(family-name:--font-mono) text-(length:--text-2xs) tabular-nums text-(--color-text-muted) flex-none">
                          {formatDuration(track.duration_secs)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
    )
}

function AlbumsSection({matchingAlbums} : {matchingAlbums : AlbumSummary[]}){
    return(
        <section className="flex flex-col gap-(--space-3) p-(--space-4) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border-subtle)">
            <div className="flex items-center justify-between">
              <h2 className="font-(family-name:--font-mono) text-(length:--text-2xs) uppercase tracking-(--tracking-wider) text-(--color-text-muted)">
                Albums
              </h2>
              <span className="font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted)">
                {matchingAlbums.length}
              </span>
            </div>

            {matchingAlbums.length === 0 ? (
              <p className="py-(--space-4) text-(length:--text-sm) text-(--color-text-muted)">
                No matching albums
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {matchingAlbums.slice(0, 12).map((album) => (
                  <li key={album.key}>
                    <button
                      type="button"
                      onClick={() => handleGroupTrack(album.tracks)}
                      className="w-full flex items-center gap-(--space-3) p-(--space-2) rounded-(--radius-sm) text-left hover:bg-(--color-surface-hover) transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) flex items-center justify-center flex-none">
                        {album.artwork_path ? (
                          <img
                            src={convertFileSrc(album.artwork_path)}
                            alt={album.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Disc3 size={16} strokeWidth={1.6} className="text-(--color-text-muted)" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-(length:--text-base) font-medium text-(--color-text-primary)">
                          {album.title}
                        </div>
                        <div className="truncate text-(length:--text-xs) text-(--color-text-secondary)">
                          {album.artist}
                        </div>
                      </div>
                      <span className="font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted) flex-none">
                        {album.tracks.length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
    )
}

function ArtistSection({matchingArtists} : {matchingArtists : ArtistMatch[]}){
    return(
                  <section className="flex flex-col gap-(--space-3) p-(--space-4) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border-subtle)">
            <div className="flex items-center justify-between">
              <h2 className="font-(family-name:--font-mono) text-(length:--text-2xs) uppercase tracking-(--tracking-wider) text-(--color-text-muted)">
                Artists
              </h2>
              <span className="font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted)">
                {matchingArtists.length}
              </span>
            </div>

            {matchingArtists.length === 0 ? (
              <p className="py-(--space-4) text-(length:--text-sm) text-(--color-text-muted)">
                No matching artists
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {matchingArtists.slice(0, 12).map((artist) => (
                  <li key={artist.name}>
                    <button
                      type="button"
                      onClick={() => handleGroupTrack(artist.tracks)}
                      className="w-full flex items-center gap-(--space-3) p-(--space-2) rounded-(--radius-sm) text-left hover:bg-(--color-surface-hover) transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-(--color-surface-elevated) flex items-center justify-center flex-none">
                        {artist.artwork_path ? (
                          <img
                            src={convertFileSrc(artist.artwork_path)}
                            alt={artist.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Mic2 size={16} strokeWidth={1.6} className="text-(--color-text-muted)" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-(length:--text-base) font-medium text-(--color-text-primary)">
                          {artist.name}
                        </div>
                        <div className="font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted)">
                          {artist.tracks.length} {artist.tracks.length === 1 ? "track" : "tracks"}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
    )
}

export default function SearchView() {
  const tracks = TracksStore((p) => p.musics);
  const currentTrackId = usePlayerStore((p) => p.current_track?.id);
  const [inputText, setInputText] = useState("");

  const query = inputText.trim().toLowerCase();

  const matchingSongs = useMemo(() => {
    if (!query) return [];
    return tracks.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.artist.toLowerCase().includes(query) ||
        t.album.toLowerCase().includes(query)
    );
  }, [tracks, query]);

  const matchingAlbums = useMemo(() => {
    if (!query) return [];
    return loadAlbums(tracks).filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.artist.toLowerCase().includes(query)
    );
  }, [tracks, query]);

  const matchingArtists = useMemo<ArtistMatch[]>(() => {
    if (!query) return [];
    return loadArtist(tracks).filter(
      (a) =>
        a.name.toLowerCase().includes(query) ||
        a.name.toLowerCase().includes(query)
    );;
  }, [tracks, query]);

  function onFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <div className="py-(--space-6) flex flex-col gap-(--space-6) w-full ">
      <form
        onSubmit={onFormSubmit}
        className="flex items-center gap-(--space-2) w-full max-w-lg h-10 px-(--space-3) border border-solid border-(--color-border-subtle) rounded-(--radius-md) bg-(--color-surface) transition-colors duration-200 focus-within:border-(--color-accent)"
        role="search"
      >
        <Search
          className="flex-none text-(--color-text-muted)"
          size={16}
          strokeWidth={1.7}
          aria-hidden="true"
        />
        <input
          className="w-full min-w-0 border-none bg-transparent outline-none text-(length:--text-base) text-(--color-text-primary) placeholder:text-(--color-text-muted) [&::-webkit-search-cancel-button]:appearance-none"
          type="search"
          placeholder="Search tracks, albums, artists..."
          aria-label="Search the library"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        {inputText && (
          <button
            type="button"
            onClick={() => setInputText("")}
            aria-label="Clear search"
            className="flex-none p-1 rounded-(--radius-sm) text-(--color-text-muted) hover:text-(--color-text-primary) hover:bg-(--color-surface-hover) transition-colors"
          >
            <X size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
      </form>

      {!query ? (
        <EmptyQueryView length={tracks.length}/>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-(--space-6) items-start w-full">
          <SongSection matchingSongs={matchingSongs} current_song_id={currentTrackId}/>
          <AlbumsSection matchingAlbums={matchingAlbums}/>
          <ArtistSection matchingArtists={matchingArtists}/>

        </div>
      )}
    </div>
  );
}
