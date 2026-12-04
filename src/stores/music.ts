
import { create } from 'zustand'
import { TrackItem } from '../types/Track'



interface CurrentMusic {
    musics : TrackItem[]
    updateMusics : (musics_list: TrackItem[])=> void
}


export const TracksStore = create<CurrentMusic>((set)=>({
    musics: [],
    updateMusics: (musics_list: TrackItem[]) => set({"musics": musics_list})
}))




