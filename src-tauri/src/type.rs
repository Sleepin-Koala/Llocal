use rodio::MixerDeviceSink;
use serde::Serialize;
use rodio::Player;

#[derive(Debug, Serialize)]
pub struct TrackMetadata {
    pub title: String,
    pub artist: String,
    pub album: String,
    pub album_artist : String,

    pub duration_secs: u64,
    pub file_path: String,
    pub artwork_path : Option<String>
}

#[derive(serde::Serialize)]
pub struct TrackItem {
    pub id: String,
    pub album_id: Option<String>,

    pub title: String,
    pub artist: String,
    pub album: String,
    pub album_artist : String,

    pub duration_secs: i64,
    pub file_path: String,
    pub artwork_path: Option<String>
}

pub struct AudioState {
    pub sink : MixerDeviceSink,
    pub player : Player,
}