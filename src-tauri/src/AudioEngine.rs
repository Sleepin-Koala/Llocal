use rodio::{MixerDeviceSink , Player};
use tauri::State;
use std::io::BufReader;
use std::fs::File;
use std::sync::Mutex;

use crate::AudioState;


#[tauri::command]
fn play_music(state: State<'_, Mutex<AudioState>>) {
    let audio = state.lock().unwrap();
    let file = File::open("a lot.mp3").expect("erreur de fichier");
    let source = rodio::Decoder::new(BufReader::new(file)).expect("erreur decodeur");
    audio.player.append(source);
    audio.player.play();
}