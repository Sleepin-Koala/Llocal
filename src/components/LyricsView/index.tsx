import { invoke } from "@tauri-apps/api/core";
import { LucideSidebarClose, Share2 } from "lucide-react";
import { MouseEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { usePlayerStore } from "../../stores/playerStore";
import { SyncedLyrics } from "./components/SyncedLyrics";
import { ShareLyricsWiew } from "./components/miniView/ShareLyricsView";
import { LyricsData, LyricsFrameProps, LyricsMode, LyricsSelectionData } from "./types";

export default function LyricsView() {
  const navigate = useNavigate();
  const current_track = usePlayerStore((p) => p.current_track);
  const [lyrics, setLyrics] = useState<LyricsData | null>(null);
  const [currentLyricsMode, setCurrentLyricsMode] = useState<LyricsMode>("karaoke");
  const [lyricsSelectionMenu, setLyricsSelectionMenu] = useState<LyricsSelectionData | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadLyrics() {
      if (!current_track) {
        setLyrics(null);
        return;
      }
      const data: LyricsData | null = await invoke("get_lyrics", {
        musicPath: current_track.file_path,
        lyricsType: "SYNCED",
      });
      if (!cancelled) {
        setLyrics(data);
        setLyricsSelectionMenu(null);
      }
    }
    loadLyrics();
    return () => {
      cancelled = true;
    };
  }, [current_track]);

  function handleLyricsSelect(e: MouseEvent<HTMLDivElement>) {
    const text = window.getSelection()?.toString().trim() ?? "";
    if (!text) {
      setLyricsSelectionMenu(null);
      return;
    }
    setLyricsSelectionMenu({
      x: e.clientX,
      y: e.clientY,
      text,
    });
  }

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex justify-end p-3">
        <LucideSidebarClose
          rotate={180}
          className="text-(--color-text-muted) hover:text-(--color-text-primary) cursor-pointer"
          onClick={() =>
            currentLyricsMode === "share"
              ? setCurrentLyricsMode("karaoke")
              : navigate(-1)
          }
        />
      </div>

      {currentLyricsMode === "karaoke" && (
        <div
          className="relative flex-1 flex flex-col items-center min-h-0 overflow-hidden"
          onMouseUp={handleLyricsSelect}
        >
          <LyricsFrame lyricsData={lyrics} />

          {lyricsSelectionMenu && (
            <button
              type="button"
              style={{
                top: lyricsSelectionMenu.y,
                left: lyricsSelectionMenu.x,
              }}
              onMouseUp={(e) => e.stopPropagation()}
              onClick={() => setCurrentLyricsMode("share")}
              className="fixed z-20 inline-flex items-center gap-(--space-2) px-(--space-3) py-(--space-2) rounded-(--radius-md) bg-(--color-surface-elevated) border border-(--color-border) text-(length:--text-xs) font-medium text-(--color-text-primary) shadow-(--shadow-popover) hover:border-(--color-accent) hover:text-(--color-accent) transition-colors cursor-pointer"
            >
              <Share2 size={13} strokeWidth={1.8} aria-hidden="true" />
              Share this lyrics
            </button>
          )}
        </div>
      )}

      {currentLyricsMode === "share" && lyricsSelectionMenu && (
        <ShareLyricsWiew lyricsSelected={lyricsSelectionMenu.text} />
      )}
    </div>
  );
}

function LyricsFrame({ lyricsData }: LyricsFrameProps) {
  if (!lyricsData) {
    return (
      <div className="flex-1 flex items-center justify-center text-(length:--text-sm) text-(--color-text-muted)">
        Lyrics not found
      </div>
    );
  }
  if (lyricsData.kind === "Synced") {
    return <SyncedLyrics data={lyricsData.data} />;
  }
  return (
    <div className="w-full h-full overflow-y-auto px-(--space-6) py-(--space-8) text-center whitespace-pre-line text-(length:--text-lg) text-(--color-text-primary)">
      {lyricsData.data}
    </div>
  );
}
