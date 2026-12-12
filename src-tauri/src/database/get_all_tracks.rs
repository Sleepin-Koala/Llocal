use rusqlite::Connection;
use crate::r#type::TrackItem;

pub fn get_all_tracks(conn: &Connection) -> Result<Vec<TrackItem>, String> {
    let mut stmt = conn
        .prepare(
            "SELECT 
                t.id,
                t.album_id,
                t.title,
                t.artist,
                COALESCE(a.title, 'Album inconnu') AS album,
                COALESCE(a.artist, t.artist) AS album_artist,
                t.duration_secs,
                t.file_path,
                a.artwork_path
             FROM tracks t
             LEFT JOIN albums a ON t.album_id = a.id
             ORDER BY a.title, t.title",
        )
        .map_err(|e| e.to_string())?;

    let rows = stmt
        .query_map([], |row| {
            Ok(TrackItem {
                id: row.get(0)?,
                album_id: row.get(1)?,
                title: row.get(2)?,
                artist: row.get(3)?,
                album: row.get(4)?,
                album_artist: row.get(5)?,
                duration_secs: row.get(6)?,
                file_path: row.get(7)?,
                artwork_path: row.get(8)?,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut tracks = Vec::new();
    for track in rows {
        tracks.push(track.map_err(|e| e.to_string())?);
    }
    Ok(tracks)
}
