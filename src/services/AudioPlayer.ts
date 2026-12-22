import { invoke } from '@tauri-apps/api/core';

export interface PlayerStatus {
  is_paused: boolean;
  is_empty: boolean;
  volume: number;
  speed: number;
  queue_len: number;
}

export const audioPlayer = {
  async play(path: string): Promise<void> {
    await invoke<void>('play_music', { path });
  },

  async pause(): Promise<void> {
    await invoke<void>('pause_music');
  },

  async resume(): Promise<void> {
    await invoke<void>('resume_music');
  },

  /**
   * Toggles between play and pause.
   * @returns `true` if playing, `false` if paused.
   */
  async togglePlayback(): Promise<boolean> {
    return await invoke<boolean>('toggle_playback');
  },

  /**
   * Stops playback completely and clears the audio queue.
   */
  async stop(): Promise<void> {
    await invoke<void>('stop_music');
  },

  /**
   * Sets the audio volume (0.0 = mute, 1.0 = normal, up to 2.0 = amplified).
   */
  async setVolume(volume: number): Promise<void> {
    await invoke<void>('set_volume', { volume });
  },

  /**
   * Sets the playback speed (1.0 = normal, 0.5 = half speed, 1.5 = faster).
   */
  async setSpeed(speed: number): Promise<void> {
    await invoke<void>('set_speed', { speed });
  },

  /**
   * Skips the currently playing track to the next one in the sink queue.
   */
  async skip(): Promise<void> {
    await invoke<void>('skip_current');
  },

  /**
   * Fetches the current state of the Rust audio sink.
   */
  async getStatus(): Promise<PlayerStatus> {
    return await invoke<PlayerStatus>('get_player_status');
  },


  /**
   * return the current position of the song (in seconds).
   */
  async getPosition(): Promise<number> {
    return await invoke<number>("get_position");
  },
};