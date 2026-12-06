import { TrackTableProps } from "../types/types";
import { TrackRow } from "./TrackRow";

export function TrackTable({
  tracks,
  onOpenOptions = () => {},
  onPlay,
  currentTrackId
}: TrackTableProps) {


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
              key={track.id}
              track={track}
              currentTrackId={currentTrackId}
              onPlay={onPlay}
              onOpenOptions={onOpenOptions}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}