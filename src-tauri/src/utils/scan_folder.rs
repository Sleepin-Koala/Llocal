use rusqlite::params;
use tauri::AppHandle;
use uuid::Uuid;
use walkdir::WalkDir;

use crate::cache::get_app_data_path;
use crate::database::{create_database, get_all_tracks, insert_album};
use crate::r#type::TrackItem;
use crate::utils::extract_metadata;

#[tauri::command]
pub fn scan_folder(path: &str, app: AppHandle) -> Result<Vec<TrackItem>, String> {
    let extensions = ["mp3", "flac", "wav", "ogg", "m4a"];
    let app_data_path = get_app_data_path(&app)?;
    let app_data_path_str = app_data_path.to_str().unwrap();
    let conn = create_database(app_data_path_str)?;

    let mut already_seen = std::collections::HashMap::new();

    for entry in WalkDir::new(path) {
        let entry = entry.map_err(|op| op.to_string());
        let entry_ = entry?;
        let file_path: &std::path::Path = entry_.path();

        if file_path.is_file() {
            if let Some(ext) = file_path.extension().and_then(|s| s.to_str()) {
                if extensions.contains(&ext.to_lowercase().as_str()) {
                    if let Some(track) = extract_metadata(file_path, &app, &mut already_seen)? {
                        let id = Uuid::new_v4();
                        let album_id = insert_album(
                            &conn,
                            &track.album,
                            &track.album_artist,
                            &track.artwork_path,
                        )?;

                        conn.execute(
                            "INSERT OR IGNORE INTO tracks (id , title, artist, album_id, duration_secs, file_path)
                             VALUES (?1, ?2, ?3, ?4, ?5 , ?6 )",
                            params![
                                id.to_string(),
                                track.title,
                                track.artist,
                                album_id,
                                track.duration_secs as i64,
                                track.file_path
                            ],
                        )
                        .map_err(|op| op.to_string())?;
                    }
                }
            }
        }
    }
    get_all_tracks(&conn)
}
