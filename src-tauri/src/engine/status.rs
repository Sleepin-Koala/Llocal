use std::sync::Mutex;
use tauri::State;
use crate::r#type::AudioState;

#[tauri::command]
pub fn get_player_status(state: State<'_, Mutex<AudioState>>) -> serde_json::Value {
    let audio = state.lock().unwrap();
    serde_json::json!({
        "is_paused": audio.player.is_paused(),
        "is_empty": audio.player.empty(), // true si aucun son n'est en cours ou en attente
        "volume": audio.player.volume(),
        "speed": audio.player.speed(),
        "queue_len": audio.player.len() // Nombre de morceaux dans le Sink
    })
}