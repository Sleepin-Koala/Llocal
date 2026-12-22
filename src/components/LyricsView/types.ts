export type LyricsData = SyncedLyricsData | UnSyncedLyricsData;
export interface SyncedLyricsData { kind: "Synced"; data: [number, string][] }
export interface UnSyncedLyricsData { kind: "Plain"; data: string }