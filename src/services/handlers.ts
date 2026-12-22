import { ChangeEvent } from "react";
import { usePlayerStore } from "../stores/playerStore";
import { TrackItem } from "../types/Track";
import { audioPlayer } from "./AudioPlayer";
import { VOLUME_KEY } from "../stores/const";
import { ajustSound } from "../utils/ajustSound";


/**
 * lui il va communiquer seulement avec le moteur et le store 
 */


export async function HandlePlay(track: TrackItem) {
  try {
    const playerStore = usePlayerStore.getState()
    playerStore.set_current_track(track)
    await audioPlayer.play(track.file_path);
  }
  catch {
    console.log("erreur")
  }
}


export async function HandleTogglePlay() {
  try {
    const playerStore = usePlayerStore.getState()
    playerStore.is_playing ? await audioPlayer.pause() : await audioPlayer.resume()
    playerStore.toggle_is_playing()
  }
  catch {
    console.log("erreur")
  }
}


export async function handleVolumeChange(e: ChangeEvent<HTMLInputElement>): Promise<void> {
  const nextVolume = Number(e.target.value);
  localStorage.setItem(VOLUME_KEY , String(nextVolume));
  try {
    const playerStore = usePlayerStore.getState()
    await audioPlayer.setVolume(ajustSound(nextVolume, "squared"));
    playerStore.set_volume(nextVolume)
  } catch (err) {
    console.error("Failed to set volume:", err);
  }
}

export async function changeVolumeTo(volume : number){
  try {
     await audioPlayer.setVolume(ajustSound(volume, "squared"));
  } catch (err){
    console.error("Somehting get wrong")
  }
}


export async function HandleNext() {
  try {
    const playerStore = usePlayerStore.getState()
    if (playerStore.queue.length == 0) return;
    const taille = playerStore.queue.length

    if (playerStore.current_index + 1 >= taille) return
    playerStore.add_index()
    await HandlePlay(playerStore.queue[usePlayerStore.getState().current_index])


  }
  catch {
    console.log("erreur")
  }
}

export async function HandlePrevious() {
  try {
    const playerStore = usePlayerStore.getState()
    if (playerStore.queue.length == 0) return;
    if (playerStore.current_index - 1 < 0) return
    playerStore.back_index()
    await HandlePlay(playerStore.queue[usePlayerStore.getState().current_index])


  }
  catch {
    console.log("erreur")
  }
}


export function handleGroupTrack(tracks : TrackItem[]){
    const updateQueue = usePlayerStore.getState().set_queue;
    updateQueue(tracks)
    HandlePlay(tracks[0])
}


export async function handlePostion(){
  const  p = await audioPlayer.getPosition()
  usePlayerStore.getState().set_current_time(p);
}
