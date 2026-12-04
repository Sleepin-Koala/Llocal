use rodio::{MixerDeviceSink, Player};
use std::sync::Mutex;
mod audio_engine;
mod r#type;
mod music_lib;
mod database;

use crate::r#audio_engine::{play_music, pause_music ,resume_music , toggle_playback , stop_music , set_speed , set_volume , skip_current , get_player_status , get_position};
use crate::r#type::AudioState;
use crate::r#music_lib::{scan_folder};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let sink: MixerDeviceSink =
        rodio::DeviceSinkBuilder::open_default_sink().expect("no audio sink declared");
    let player: Player = Player::connect_new(&sink.mixer());
    let engine: AudioState = AudioState { sink, player };

    tauri::Builder::default()
        .manage(Mutex::new(engine))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            scan_folder,
            play_music,
            pause_music,
            resume_music,
            toggle_playback,
            stop_music,
            set_volume,
            set_speed,
            skip_current,
            get_position,
            get_player_status
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
