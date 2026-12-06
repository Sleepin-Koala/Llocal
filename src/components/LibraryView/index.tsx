import { TracksStore } from '../../stores/music';
import { usePlayerStore } from '../../stores/playerStore';
import { TrackRow } from './components/TrackRow';
import { TrackTableProps } from './types/types';
import { HandlePlay } from '../../services/handlers';
import { invoke } from '@tauri-apps/api/core';
import { Loader2, FolderOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import { TrackItem } from '../../types/Track';
import { open } from "@tauri-apps/plugin-dialog";

function TrackTable({
  tracks,
  onOpenOptions = () => { },
  onPlay

}: TrackTableProps) {

  const currentTrack = usePlayerStore((p) => p.current_track);

  return (
    <div className="flex-1 overflow-y-auto mt-(--space-2) pr-1 scroll-smooth select-none relative z-10">
      <table className="w-full border-collapse text-left">
        <thead className="sticky top-0 z-20 bg-(--color-bg)/95 backdrop-blur-sm font-(family-name:--font-mono) text-(length:--text-2xs) text-(--color-text-muted) uppercase tracking-(--tracking-wider)">
          <tr className="h-9 border-b border-(--color-border-subtle)">
            <th className="w-12 font-normal" scope="col"></th>
            <th className="pl-2 font-normal" scope="col">
              Title
            </th>
            <th className="font-normal" scope="col">
              Artist
            </th>
            <th className="font-normal hidden md:table-cell" scope="col">
              Album
            </th>

            <th className="text-right pr-4 font-normal" scope="col">
              Duration
            </th>
            <th className="w-20 font-normal" scope="col"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-(--color-border-subtle) text-(length:--text-base)">
          {tracks.map((track) => (
            <TrackRow
              key={track.title}
              track={track}
              isActive={currentTrack?.id === track.id}
              onPlay={onPlay}
              onOpenOptions={onOpenOptions}
            />
          ))}
        </tbody>
      </table>
    </div>
  );

}



export default function LibraryView() {
  const tracks = TracksStore((p) => p.musics);
  const updateMusics = TracksStore((p) => p.updateMusics);


  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scanPath = async (folderPath: string) => {
    setError(null);
    setIsLoading(true);
    try {
      const listTracks = await invoke<TrackItem[]>('scan_folder', { path: folderPath });
      updateMusics(listTracks);
    } catch (e) {
      setError(String(e));
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    const savedPath = localStorage.getItem('path');
    if (savedPath && tracks.length === 0) {
      scanPath(savedPath);
    }
  }, []);


  const handlePickFolder = async () => {
    setError(null);
    try {
      const path = await open({ directory: true, multiple: false });
      if (path) {
        localStorage.setItem('path', path);
        await scanPath(path);
      }
    } catch (e) {
      setError(String(e));
    }
  };
  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-(--space-4)">
        <Loader2
          size={36}
          strokeWidth={1.6}
          className="animate-spin text-(--color-accent)"
          aria-hidden="true"
        />
        <p className="text-sm font-500 text-(--color-text-primary)">
          Scan du dossier musical en cours...
        </p>
      </div>
    );
  }
  if (tracks.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-(--space-6)">
        <button
          type="button"
          onClick={handlePickFolder}
          aria-label="Choisir le dossier de musique"
          className="flex items-center justify-center w-24 h-24 rounded-md text-(--color-text-secondary) bg-(--color-surface) border border-solid border-[var(--color-border-subtle)] transition-colors duration-200 ease-in-out hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]"
        >
          <FolderOpen size={44} strokeWidth={1.4} aria-hidden="true" />
        </button>
        <div className="flex flex-col items-center gap-(--space-1) text-center">
          <p className="text-sm font-500 text-(--color-text-primary)">
            Choisissez votre dossier de musique
          </p>
          <p className="text-xs text-(--color-text-muted)">
            Cliquez sur l'icône pour ouvrir le sélecteur de dossier
          </p>
          {error && (
            <p className="text-xs text-(--color-error,#e07070)">{error}</p>
          )}
        </div>
      </div>
    );
  }
  return <TrackTable tracks={tracks} onPlay={HandlePlay} />;
}
