use std::collections::HashMap;
use lofty::file::{AudioFile, TaggedFileExt};
use lofty::probe::Probe;
use lofty::tag::{Accessor, ItemKey};
use tauri::AppHandle;
use uuid::Uuid;

use crate::cache::get_app_data_path;
use crate::r#type::TrackMetadata;

pub fn extract_metadata(
    path: &std::path::Path,
    app: &AppHandle,
    seen_map: &mut HashMap<(String, String), Option<String>>,
) -> Result<Option<TrackMetadata>, String> {
    const COVER_PATH: &str = "cover";

    let tagged_file: Probe<std::io::BufReader<std::fs::File>> =
        Probe::open(path).map_err(|op| op.to_string())?;

    if let Some(prop) = tagged_file.read().ok() {
        let p = prop.properties();
        let tag = prop.primary_tag().or_else(|| prop.first_tag());

        let title = tag
            .and_then(|t| t.title().map(|s| s.to_string()))
            .unwrap_or_else(|| "Titre inconnu".to_string());

        let artist: String = tag
            .and_then(|t| t.artist().map(|s| s.to_string()))
            .unwrap_or_else(|| "Artiste inconnu".to_string());

        let album_artist = tag
            .and_then(|f| f.get_string(ItemKey::AlbumArtist))
            .map(|f| f.to_string())
            .unwrap_or_else(|| "artist inconnu".to_string());

        let album = tag
            .and_then(|t| t.album().map(|s: std::borrow::Cow<'_, str>| s.to_string()))
            .unwrap_or_else(|| "Album inconnu".to_string());

        let key = (album_artist.clone(), album.clone());

        let artwork_path = if let Some(cached) = seen_map.get(&key) {
            cached.clone()
        } else {
            let mut saved_path: Option<String> = None;
            if let Some(pic) = tag.and_then(|t| t.pictures().first()) {
                let data: &[u8] = pic.data();

                let file_path = get_app_data_path(app)?
                    .join(COVER_PATH)
                    .join(format!("{}.jpg", Uuid::new_v4()));

                if let Some(parent) = file_path.parent() {
                    std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
                }
                saved_path = Some(file_path.to_string_lossy().to_string());

                std::fs::write(&file_path, data).map_err(|e| e.to_string())?;
            }
            seen_map.insert(key, saved_path.clone());
            saved_path
        };

        Ok(Some(TrackMetadata {
            title,
            artist,
            album,
            album_artist,
            duration_secs: p.duration().as_secs(),
            file_path: path.to_string_lossy().to_string(),
            artwork_path,
        }))
    } else {
        Ok(None)
    }
}
