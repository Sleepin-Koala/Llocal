use rodio::{MixerDeviceSink, Player};
use std::sync::Mutex;

mod r#type;
use crate::r#type::AudioState;
pub mod database;
pub mod cache;
pub mod engine;
pub mod utils;




#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let sink: MixerDeviceSink =
        rodio::DeviceSinkBuilder::open_default_sink().expect("no audio sink declared");
    let player: Player = Player::connect_new(&sink.mixer());
    let engine: AudioState = AudioState { sink, player };

    tauri::Builder::default()
        .manage(Mutex::new(engine))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            utils::scan_folder,
            utils::get_lyrics,
            engine::play_music,
            engine::pause_music,
            engine::resume_music,
            engine::toggle_playback,
            engine::stop_music,
            engine::set_volume,
            engine::set_speed,
            engine::skip_current,
            engine::get_position,
            engine::get_player_status
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
