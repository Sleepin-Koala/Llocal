import { ChangeEvent } from "react";
import { usePlayerStore } from "../stores/playerStore";
import { TrackItem } from "../types/Track";
import { audioPlayer } from "./AudioPlayer";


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
  try {
    const playerStore = usePlayerStore.getState()
    await audioPlayer.setVolume(nextVolume);
    playerStore.set_volume(nextVolume)
  } catch (err) {
    console.error("Failed to set volume:", err);
  }
}