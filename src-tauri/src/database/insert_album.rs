use rusqlite::{params, Connection};
use uuid::Uuid;

pub fn insert_album(
    conn: &Connection,
    title: &str,
    artist: &str,
    artwork_path: &Option<String>
) -> Result<Option<String>, String> {
    if title.trim().is_empty() {
        return Ok(None);
    }

    let id = Uuid::new_v4().to_string();

    conn.execute(
        "INSERT INTO albums (id, title, artist,artwork_path)
         VALUES (?1, ?2, ?3 , ?4)
         ON CONFLICT(title, artist) DO NOTHING",
        params![id, title, artist , artwork_path],
    )
    .map_err(|e| e.to_string())?;

    let album_id: String = conn
        .query_row(
            "SELECT id FROM albums
         WHERE title = ?1 AND artist = ?2",
            params![title, artist],
            |row| row.get(0),
        )
        .map_err(|e| e.to_string())?;

    Ok(Some(album_id))
}