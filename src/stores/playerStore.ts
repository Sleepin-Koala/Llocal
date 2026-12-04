import { create } from "zustand";
import { TrackItem } from "../types/Track";

interface PlayerStoreProps {
  current_track: TrackItem | null;
  is_playing: boolean;
  current_time: number;
  duration: number;
  volume: number;

  set_current_track: (track: TrackItem) => void;
  set_is_playing: (value: boolean) => void;
  set_current_time: (value: number) => void;
  set_duration: (value: number) => void;
  set_volume: (value: number) => void;
}

export const usePlayerStore = create<PlayerStoreProps>((set) => ({
  current_track: null,
  is_playing: false,
  current_time: 0,
  duration: 0,
  volume: 1,
  
  set_current_track: (track) =>
    set({
      current_track: track,
      current_time: 0,
      is_playing: false,
    }),

  set_is_playing: (value) =>
    set({ is_playing: value }),

  set_current_time: (value) =>
    set({ current_time: value }),

  set_duration: (value) =>
    set({ duration: value }),

  set_volume: (value) =>
    set({ volume: value }),
}));