
import { create } from 'zustand'
import { TrackItem } from '../types/Track'

export enum NavigationPath {
  home = "/home",
  Library = "/library",
  Albums = "/albums",
  playsists = "/playlists",
  analytics = "/analytics",
  settings = "/settings"
}




interface CoreStoreProps {
    first_launch : boolean
    current_path : NavigationPath,
    setCurrentPath : (path : NavigationPath)=>void,
    current_track : TrackItem | null
    set_current_track : (track : TrackItem) => void
}



export const getCoreStore = create<CoreStoreProps>((set)=>({
    first_launch: true,
    current_path: NavigationPath.Library,
    setCurrentPath: (path)=>set({"current_path" : path}),
    current_track: null,
    set_current_track: (current_track)=>set({current_track})
}))




