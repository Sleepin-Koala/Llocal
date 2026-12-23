import { convertFileSrc } from "@tauri-apps/api/core";
import { Music } from "lucide-react";
import { TrackItem } from "../../../../types/Track";

export interface CardThemePreset {
  id: string;
  name: string;
  bgFrom: string;
  bgTo: string;
  text: string;
  subtext: string;
  accent: string;
  border: string;
}

export const CARD_THEMES: CardThemePreset[] = [
  {
    id: "midnight",
    name: "Midnight Gold",
    bgFrom: "#1c1a17",
    bgTo: "#111110",
    text: "#eae8e1",
    subtext: "#a19f97",
    accent: "#d5a66b",
    border: "rgba(213, 166, 107, 0.28)",
  },
  {
    id: "crimson",
    name: "Crimson Velvet",
    bgFrom: "#4c1421",
    bgTo: "#1d090e",
    text: "#fff1f2",
    subtext: "#fda4af",
    accent: "#fb7185",
    border: "rgba(251, 113, 133, 0.28)",
  },
  {
    id: "ocean",
    name: "Deep Ocean",
    bgFrom: "#102a43",
    bgTo: "#091522",
    text: "#f0f9ff",
    subtext: "#93c5fd",
    accent: "#38bdf8",
    border: "rgba(56, 189, 248, 0.28)",
  },
  {
    id: "forest",
    name: "Forest Tape",
    bgFrom: "#143326",
    bgTo: "#0a1913",
    text: "#ecfdf5",
    subtext: "#86efac",
    accent: "#4ade80",
    border: "rgba(74, 222, 128, 0.28)",
  },
  {
    id: "paper",
    name: "Warm Paper",
    bgFrom: "#f5f0e6",
    bgTo: "#e6decb",
    text: "#181715",
    subtext: "#5c5850",
    accent: "#b45309",
    border: "rgba(24, 23, 21, 0.14)",
  },
];

export interface ShareLyricsCardProps {
  track: TrackItem | null;
  lyrics: string;
  theme: CardThemePreset;
  showCover: boolean;
  showBrand: boolean;
}

export function ShareLyricsCard({
  track,
  lyrics,
  theme,
  showCover,
  showBrand,
}: ShareLyricsCardProps) {
  return (
    <div
      className="relative w-full max-w-[380px] rounded-2xl p-6 shadow-2xl overflow-hidden select-none transition-all duration-300"
      style={{
        background: `linear-gradient(155deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%)`,
        color: theme.text,
        border: `1px solid ${theme.border}`,
      }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: theme.accent }}
        aria-hidden="true"
      />

      {/* Track Header */}
      <div className="relative flex items-center gap-3.5 mb-6">
        {showCover && (
          <div
            className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center flex-none shadow-md"
            style={{
              backgroundColor: "rgba(0,0,0,0.22)",
              border: `1px solid ${theme.border}`,
            }}
          >
            {track?.artwork_path ? (
              <img
                src={convertFileSrc(track.artwork_path)}
                alt={track.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <Music size={18} style={{ color: theme.accent }} aria-hidden="true" />
            )}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold" style={{ color: theme.text }}>
            {track?.title ?? "Unknown Track"}
          </div>
          <div className="truncate text-xs mt-0.5" style={{ color: theme.subtext }}>
            {track?.artist ?? "Unknown Artist"}
          </div>
        </div>
      </div>

      {/* Lyric Quote */}
      <blockquote
        className="relative text-xl font-bold leading-snug tracking-tight whitespace-pre-line break-words my-2"
        style={{ color: theme.text }}
      >
        <span
          className="block text-2xl leading-none mb-1 opacity-75 font-serif"
          style={{ color: theme.accent }}
          aria-hidden="true"
        >
          “
        </span>
        {lyrics || "Select lyrics to preview your card..."}
      </blockquote>

      {/* Footer Brand */}
      {showBrand && (
        <div
          className="relative mt-6 pt-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em]"
          style={{
            borderTop: `1px solid ${theme.border}`,
            color: theme.subtext,
          }}
        >
          <span className="inline-flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.accent }}
              aria-hidden="true"
            />
            Llora
          </span>
          <span style={{ color: theme.accent }}>Lyrics</span>
        </div>
      )}
    </div>
  );
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const next = `${current} ${words[i]}`;
      if (ctx.measureText(next).width <= maxWidth) {
        current = next;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

export async function exportCardToCanvas({
  track,
  lyrics,
  theme,
  showCover,
  showBrand,
}: ShareLyricsCardProps): Promise<HTMLCanvasElement> {
  const width = 840;
  const pad = 64;
  const contentWidth = width - pad * 2;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  // Measure lyric lines first to size height dynamically
  ctx.font = '700 42px "Manrope", sans-serif';
  const wrappedLines = wrapCanvasText(ctx, lyrics || " ", contentWidth);
  const lineHeight = 56;
  const headerHeight = 96;
  const quoteTopGap = 48;
  const footerHeight = showBrand ? 96 : 24;
  const height = Math.max(
    520,
    pad + headerHeight + quoteTopGap + wrappedLines.length * lineHeight + footerHeight + pad
  );

  canvas.width = width;
  canvas.height = height;

  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, width * 0.85, height);
  grad.addColorStop(0, theme.bgFrom);
  grad.addColorStop(1, theme.bgTo);
  roundRectPath(ctx, 0, 0, width, height, 36);
  ctx.fillStyle = grad;
  ctx.fill();

  // Header cover + track info
  let textX = pad;
  if (showCover) {
    const coverSize = 92;
    ctx.save();
    roundRectPath(ctx, pad, pad, coverSize, coverSize, 16);
    ctx.clip();
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(pad, pad, coverSize, coverSize);

    if (track?.artwork_path) {
      try {
        const res = await fetch(convertFileSrc(track.artwork_path));
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        ctx.drawImage(bitmap, pad, pad, coverSize, coverSize);
        bitmap.close();
      } catch {
        // Ignore cover fetch failure; fallback box remains visible
      }
    }
    ctx.restore();
    textX = pad + coverSize + 24;
  }

  ctx.fillStyle = theme.text;
  ctx.font = '600 28px "Manrope", sans-serif';
  ctx.fillText(track?.title ?? "Unknown Track", textX, pad + 38, width - textX - pad);

  ctx.fillStyle = theme.subtext;
  ctx.font = '400 22px "Manrope", sans-serif';
  ctx.fillText(track?.artist ?? "Unknown Artist", textX, pad + 72, width - textX - pad);

  // Decorative opening quote
  const quoteY = pad + headerHeight + 36;
  ctx.fillStyle = theme.accent;
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText("“", pad, quoteY);

  // Lyric lines
  ctx.fillStyle = theme.text;
  ctx.font = '700 42px "Manrope", sans-serif';
  let y = quoteY + 52;
  for (const line of wrappedLines) {
    ctx.fillText(line, pad, y);
    y += lineHeight;
  }

  // Footer
  if (showBrand) {
    const footerY = height - pad - 12;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, footerY - 38);
    ctx.lineTo(width - pad, footerY - 38);
    ctx.stroke();

    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(pad + 8, footerY - 7, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.subtext;
    ctx.font = '500 20px "IBM Plex Mono", monospace';
    ctx.fillText("LLORA", pad + 28, footerY);

    ctx.fillStyle = theme.accent;
    const tagText = "LYRICS";
    const tagWidth = ctx.measureText(tagText).width;
    ctx.fillText(tagText, width - pad - tagWidth, footerY);
  }

  return canvas;
}



