import React from 'react';
import { Music } from 'lucide-react';
import { TrackRowProps } from '../types/types';
import { convertFileSrc } from '@tauri-apps/api/core';
import { formatDuration } from '../../../utils/format';

export const TrackRow: React.FC<TrackRowProps> = ({
  track,
  isActive,
  onPlay,
  onOpenOptions,
}) => {
  const handleOptionsClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onOpenOptions?.(track);
  };

  return (
    <tr
      onClick={() => onPlay?.(track)}
      className={`group h-12 hover:bg-(--color-surface-hover) text-(--color-text-primary) transition-colors cursor-pointer ${
        isActive ? 'bg-(--color-accent-soft) text-(--color-accent)' : ''
      }`}
    >
      <td className="text-center p-1 w-12">
        <div className="w-9 h-9 rounded-(--radius-artwork) overflow-hidden bg-(--color-surface-elevated) relative shadow-sm mx-auto flex items-center justify-center">
          {track.artwork_path ? (
            <img
              src={convertFileSrc(track.artwork_path)}
              alt={track.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Music
              size={16}
              strokeWidth={1.6}
              className="text-(--color-text-muted)"
              aria-hidden="true"
            />
          )}
        </div>
      </td>

      {/* Titre */}
      <td className="pl-2 max-w-0">
        <div className="flex items-center gap-(--space-2) min-w-0">
          <span
            className={`font-medium truncate transition-colors ${
              isActive
                ? 'text-(--color-accent)'
                : 'text-(--color-text-primary) group-hover:text-(--color-accent)'
            }`}
          >
            {track.title}
          </span>
        </div>
      </td>

      {/* Artiste */}
      <td className="text-(--color-text-secondary) truncate max-w-0 pr-2">
        {track.artist}
      </td>

      {/* Album */}
      <td className="text-(--color-text-muted) truncate max-w-0 pr-2 hidden md:table-cell">
        {track.album}
      </td>

      {/* Durée formatée depuis duration_secs */}
      <td className="text-right pr-4 font-(family-name:--font-mono) text-(length:--text-xs) tabular-nums text-(--color-text-muted) group-hover:text-(--color-text-primary)">
        {formatDuration(track.duration_secs)}
      </td>

      {/* Actions */}
      <td className="w-20">
        <div className="flex items-center justify-center gap-1 text-(--color-text-muted)">
          <button
            onClick={handleOptionsClick}
            className="hover:text-(--color-text-primary) transition-colors p-1 opacity-0 group-hover:opacity-100"
            title="Options"
            type="button"
          />
        </div>
      </td>
    </tr>
  );
};
