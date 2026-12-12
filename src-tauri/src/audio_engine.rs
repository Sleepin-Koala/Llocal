use tauri::State;
use std::sync::Mutex;
use std::fs::File;
use std::io::BufReader;
use crate::r#type::AudioState;

#[tauri::command]
pub fn play_music(state: State<'_, Mutex<AudioState>>, path: String) -> Result<(), String> {
    let audio = state.lock().map_err(|e| e.to_string())?;
    
    audio.player.stop(); 

    let file = File::open(&path).map_err(|e| format!("Erreur fichier : {}", e))?;
    let source = rodio::Decoder::new(BufReader::new(file))
        .map_err(|e: rodio::decoder::DecoderError| format!("Erreur décodeur : {}", e))?;

    audio.player.append(source);
    audio.player.play();
    Ok(())
}

#[tauri::command]
pub fn pause_music(state: State<'_, Mutex<AudioState>>) {
    let audio = state.lock().unwrap();
    audio.player.pause();
}

#[tauri::command]
pub fn resume_music(state: State<'_, Mutex<AudioState>>) {
    let audio = state.lock().unwrap();
    audio.player.play(); // play() reprend la lecture là où pause() l'a arrêtée
}

#[tauri::command]
pub fn toggle_playback(state: State<'_, Mutex<AudioState>>) -> bool {
    let audio = state.lock().unwrap();
    if audio.player.is_paused() {
        audio.player.play();
        true // En cours de lecture
    } else {
        audio.player.pause();
        false // En pause
    }
}

#[tauri::command]
pub fn stop_music(state: State<'_, Mutex<AudioState>>) {
    let audio = state.lock().unwrap();
    // stop() vide complètement la file d'attente (contrairement à pause())
    audio.player.stop(); 
}

#[tauri::command]
pub fn set_volume(state: State<'_, Mutex<AudioState>>, volume: f32) {
    let audio = state.lock().unwrap();
    // 1.0 = volume normal, 0.0 = muet, > 1.0 = amplification
    audio.player.set_volume(volume.clamp(0.0, 2.0));
}

#[tauri::command]
pub fn set_speed(state: State<'_, Mutex<AudioState>>, speed: f32) {
    let audio = state.lock().unwrap();
    // 1.0 = vitesse normale, 1.5 = accéléré, 0.5 = ralenti
    audio.player.set_speed(speed.max(0.1));
}

#[tauri::command]
pub fn get_position(state: State<'_, Mutex<AudioState>>) -> f64 {
    let audio = state.lock().unwrap();
    return audio.player.get_pos().as_secs_f64();
}

#[tauri::command]
pub fn skip_current(state: State<'_, Mutex<AudioState>>) {
    let audio = state.lock().unwrap();
    // Passe immédiatement au morceau suivant dans la file (si append() a été appelé plusieurs fois)
    audio.player.skip_one();
}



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