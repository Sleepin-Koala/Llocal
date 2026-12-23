export type LyricsMode = "karaoke" | "share";

export type SyncedLine = [number, string];

export type LyricsData = SyncedLyricsData | UnSyncedLyricsData;

export interface SyncedLyricsData {
  kind: "Synced";
  data: SyncedLine[];
}

export interface UnSyncedLyricsData {
  kind: "Plain";
  data: string;
}

export interface LyricsSelectionData {
  x: number;
  y: number;
  text: string;
}

export interface SyncedLyricsProps {
  data: SyncedLine[];
}

export interface LyricsFrameProps {
  lyricsData: LyricsData | null;
}

export interface ShareLyricsViewProps {
  lyricsSelected: string;
}
