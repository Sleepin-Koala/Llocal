import { create } from "zustand";
import { TrackItem } from "../types/Track";
import { THEME_KEY } from "./const";

export enum NavigationPath {
  Search = "/search",
  Library = "/library",
  Albums = "/albums",
  Artists = "/artists",
  playsists = "/playlists",
  Lyrics = "/lyrics",
  settings = "/settings",
}

// Add new theme IDs to this union as you create them (e.g. "midnight" | "paper" | "terminal")
export type ThemeId = "midnight";

const savedTheme = (localStorage.getItem(THEME_KEY) as ThemeId | null) ?? "midnight";

interface CoreStoreProps {
  first_launch: boolean;
  current_track: TrackItem | null;
  set_current_track: (track: TrackItem) => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

export const getCoreStore = create<CoreStoreProps>((set) => ({
  first_launch: true,
  current_track: null,
  set_current_track: (current_track) => set({ current_track }),
  theme: savedTheme,
  setTheme: (theme) => {
    localStorage.setItem(THEME_KEY, theme);
    set({ theme });
  },
}));
