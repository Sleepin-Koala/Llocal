import { useState } from "react";
import { Check, Copy, Download, Image as ImageIcon, Sparkles } from "lucide-react";
import { usePlayerStore } from "../../../../stores/playerStore";
import { ShareLyricsViewProps } from "../../types";

import {
  CARD_THEMES,
  CardThemePreset,
  exportCardToCanvas,
  ShareLyricsCard,
} from "./shareLyricsCard";
import { exportCanvasToPng } from "../../../../utils/exportCanvasToPng";
import { save } from "@tauri-apps/plugin-dialog";


export function ShareLyricsWiew({ lyricsSelected }: ShareLyricsViewProps) {
  const currentTrack = usePlayerStore((s) => s.current_track);

  const [quote, setQuote] = useState(lyricsSelected);
  const [selectedTheme, setSelectedTheme] = useState<CardThemePreset>(CARD_THEMES[0]);
  const [showCover, setShowCover] = useState(true);
  const [showBrand, setShowBrand] = useState(true);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  async function handleCopyText() {
    const caption = currentTrack
      ? `"${quote}"\n— ${currentTrack.title} · ${currentTrack.artist}`
      : quote;
    await navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }





  async function handleExportPng() {
    setExporting(true);
    try {
      const canvas : HTMLCanvasElement= await exportCardToCanvas({
        track: currentTrack,
        lyrics: quote,
        theme: selectedTheme,
        showCover,
        showBrand,
      });


     const safeName = (currentTrack?.title ?? "lyrics")
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, "-");

    const filePath = await save({
      defaultPath: `${safeName}.png`,
      filters: [{ name: "PNG Image", extensions: ["png"] }],
    });

    if (!filePath) return;


   

      exportCanvasToPng(canvas , filePath);
      setExported(true);
      setTimeout(() => setExported(false), 2000);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-(--space-6) py-(--space-4)">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-(--space-8) items-center">
        {/* Live Card Preview */}
        <div className="flex flex-col items-center justify-center p-(--space-6) rounded-(--radius-lg) bg-(--color-surface) border border-(--color-border-subtle)">
          <ShareLyricsCard
            track={currentTrack}
            lyrics={quote}
            theme={selectedTheme}
            showCover={showCover}
            showBrand={showBrand}
          />
        </div>

        {/* Customization Controls */}
        <div className="flex flex-col gap-(--space-6)">
          <div>
            <h1 className="text-(length:--text-lg) font-medium text-(--color-text-primary)">
              Share Lyrics Card
            </h1>
            <p className="mt-(--space-1) text-(length:--text-xs) text-(--color-text-muted)">
              Pick a palette, tweak the quote, and export as an image.
            </p>
          </div>

          {/* Theme Swatches */}
          <div className="flex flex-col gap-(--space-2)">
            <span className="font-(family-name:--font-mono) text-(length:--text-2xs) uppercase tracking-(--tracking-wider) text-(--color-text-muted)">
              Card Mood
            </span>
            <div className="flex flex-wrap gap-2">
              {CARD_THEMES.map((preset) => {
                const isSelected = preset.id === selectedTheme.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedTheme(preset)}
                    title={preset.name}
                    aria-label={preset.name}
                    aria-pressed={isSelected}
                    className={`w-9 h-9 rounded-full border-2 transition-transform cursor-pointer ${
                      isSelected
                        ? "border-(--color-accent) scale-110"
                        : "border-(--color-border) hover:scale-105"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${preset.bgFrom}, ${preset.bgTo})`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Editable Quote */}
          <label className="flex flex-col gap-(--space-2)">
            <span className="font-(family-name:--font-mono) text-(length:--text-2xs) uppercase tracking-(--tracking-wider) text-(--color-text-muted)">
              Edit Quote
            </span>
            <textarea
              rows={4}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full p-(--space-3) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border-subtle) text-(length:--text-sm) text-(--color-text-primary) outline-none focus:border-(--color-accent) resize-none"
            />
          </label>

          {/* Toggles */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowCover((v) => !v)}
              aria-pressed={showCover}
              className={`inline-flex items-center gap-1.5 px-(--space-3) py-1.5 rounded-(--radius-full) text-(length:--text-xs) border transition-colors cursor-pointer ${
                showCover
                  ? "bg-(--color-accent-soft) border-(--color-accent) text-(--color-accent)"
                  : "bg-(--color-surface) border-(--color-border-subtle) text-(--color-text-secondary)"
              }`}
            >
              <ImageIcon size={13} aria-hidden="true" />
              Album Cover
            </button>

            <button
              type="button"
              onClick={() => setShowBrand((v) => !v)}
              aria-pressed={showBrand}
              className={`inline-flex items-center gap-1.5 px-(--space-3) py-1.5 rounded-(--radius-full) text-(length:--text-xs) border transition-colors cursor-pointer ${
                showBrand
                  ? "bg-(--color-accent-soft) border-(--color-accent) text-(--color-accent)"
                  : "bg-(--color-surface) border-(--color-border-subtle) text-(--color-text-secondary)"
              }`}
            >
              <Sparkles size={13} aria-hidden="true" />
              Llora Badge
            </button>
          </div>

          {/* Export Actions */}
          <div className="flex items-center gap-(--space-3) pt-(--space-2)">
            <button
              type="button"
              onClick={handleExportPng}
              disabled={exporting || !quote.trim()}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-(--space-4) rounded-(--radius-md) bg-(--color-accent) text-(--color-accent-contrast) text-(length:--text-sm) font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
            >
              {exported ? <Check size={15} /> : <Download size={15} />}
              {exported ? "Saved PNG!" : exporting ? "Rendering..." : "Export PNG"}
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              disabled={!quote.trim()}
              className="inline-flex items-center justify-center gap-2 h-10 px-(--space-4) rounded-(--radius-md) bg-(--color-surface) border border-(--color-border) text-(length:--text-sm) text-(--color-text-primary) hover:bg-(--color-surface-hover) disabled:opacity-40 transition-colors cursor-pointer"
            >
              {copied ? <Check size={15} className="text-(--color-accent)" /> : <Copy size={15} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
