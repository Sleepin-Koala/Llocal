use std::path::PathBuf;
use tauri::{AppHandle, Manager};

pub fn get_app_data_path(app: &AppHandle) -> Result<PathBuf, String> {
    let path = app.path().app_data_dir().map_err(|e| e.to_string())?;
    Ok(path)
}
