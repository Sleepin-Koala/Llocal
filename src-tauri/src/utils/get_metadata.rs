use std::collections::HashMap;
use std::path::Path;

use lofty::file::{AudioFile, TaggedFileExt};
use lofty::probe::Probe;
use lofty::tag::{ItemKey, Tag};
use tauri::AppHandle;
use uuid::Uuid;

use crate::cache::get_app_data_path;
use crate::r#type::TrackMetadata;

const COVER_DIR: &str = "cover";

fn read_field(tag: Option<&Tag>, key: ItemKey, fallback: &str) -> String {
    tag.and_then(|t| t.get_string(key))
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_owned)
        .unwrap_or_else(|| fallback.to_string())
}

/// Returns the cached cover path for `(album_artist, album)`, or writes the embedded picture once.
fn resolve_artwork(
    tag: Option<&Tag>,
    app: &AppHandle,
    key: (String, String),
    seen_map: &mut HashMap<(String, String), Option<String>>,
) -> Result<Option<String>, String> {
    if let Some(cached) = seen_map.get(&key) {
        return Ok(cached.clone());
    }

    let mut saved_path: Option<String> = None;
    if let Some(pic) = tag.and_then(|t| t.pictures().first()) {
        let file_path = get_app_data_path(app)?
            .join(COVER_DIR)
            .join(format!("{}.jpg", Uuid::new_v4()));

        if let Some(parent) = file_path.parent() {
            std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }

        std::fs::write(&file_path, pic.data()).map_err(|e| e.to_string())?;
        saved_path = Some(file_path.to_string_lossy().to_string());
    }

    seen_map.insert(key, saved_path.clone());
    Ok(saved_path)
}

pub fn extract_metadata(
    path: &Path,
    app: &AppHandle,
    seen_map: &mut HashMap<(String, String), Option<String>>,
) -> Result<Option<TrackMetadata>, String> {

    let tagged_file = Probe::open(path).map_err(|e| e.to_string())?;
    let Ok(prop) = tagged_file.read() 
    
    else {
        return Ok(None);
    };

    let duration_secs = prop.properties().duration().as_secs();
    let tag = prop.primary_tag().or_else(|| prop.first_tag());

    let title = read_field(tag, ItemKey::TrackTitle, "Titre inconnu");
    let artist = read_field(tag, ItemKey::TrackArtist, "Artiste inconnu");
    let album_artist = read_field(tag, ItemKey::AlbumArtist, &artist);
    let album = read_field(tag, ItemKey::AlbumTitle, "Album inconnu");

    let artwork_path = resolve_artwork(tag, app, (album_artist.clone(), album.clone()), seen_map)?;

    Ok(Some(TrackMetadata {
        title,
        artist,
        album,
        album_artist,
        duration_secs,
        file_path: path.to_string_lossy().to_string(),
        artwork_path,
    }))
}
