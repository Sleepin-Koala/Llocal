use std::fs::File;

use lofty::config::ParseOptions;
use lofty::file::FileType::Mpeg;
use lofty::file::{AudioFile, TaggedFileExt};
use lofty::mpeg::MpegFile;
use lofty::probe::Probe;
use lofty::tag::ItemKey;
use lofty::id3::v2::{Frame , SynchronizedTextFrame};
use lofty::tag::TagType::Id3v2;
use serde::{Serialize,Deserialize};
use serde_json::Error;


#[derive(PartialEq , Serialize, Deserialize)]
pub enum  LyricsType {
    SYNCED,
    UNSYNCED 
}

#[derive(serde::Serialize)]
#[serde(tag = "kind", content = "data")]
pub enum LyricsData {
    Plain(String),
    Synced(Vec<(u32, String)>),
}


pub fn get_sylt(music_path : &String) -> Option<LyricsData>{
    if let Ok(mut file) = File::open(music_path){
        if let Ok(mpeg) = MpegFile::read_from(&mut file, ParseOptions::new()){
            if let Some(id3v2) = mpeg.id3v2() {

                for frame in id3v2 {

                    if let Frame::Binary(bin_frame) = frame && frame.id_str() == "SYLT" {

                        if let Ok(sylt) = SynchronizedTextFrame::parse(&bin_frame.data[..] , frame.flags()) {

                            return Some(LyricsData::Synced(sylt.content));
                        }
                    }
                }
            }
        }
    }
    None
}

// prop.properties() retourne une structure (&FileProperties) contenant les infos techniques du son : durée, bitrate (débit), fréquence d'échantillonnage (Hz), nombre de canaux (stéréo/mono).
// prop.tags() retourne un tableau (&[Tag]) contenant les métadonnées : titre, artiste, album, pochette, etc.

#[tauri::command]
pub async fn get_lyrics(music_path: String , lyrics_type: LyricsType) -> Result<Option<LyricsData>, String> {

    let tagged_file: Probe<std::io::BufReader<std::fs::File>> =
        Probe::open(&music_path).map_err(|op| op.to_string())?;

    if let Some(prop) = tagged_file.read().ok() {
        let pro = prop.tags();
        println!("{}",pro.len());
        if ( lyrics_type == LyricsType::SYNCED){
            return  Ok(get_sylt(&music_path));
        }
    }
    Ok(None)

}



