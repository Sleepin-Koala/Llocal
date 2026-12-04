use uuid::Uuid;
use std::io::BufReader;
use std::fs::File;



#[tauri::command]
pub fn play_music(){

    let my_sink = rodio::DeviceSinkBuilder::open_default_sink().expect("no audio sink declared");
    let buf = BufReader::new(File::open("a lot.mp3").expect("erreur de fichier"));
    let player = rodio::play(&my_sink.mixer(), buf).expect("erreur lors de la lecture de la musique");
    std::thread::sleep(std::time::Duration::from_secs(5));

    
}