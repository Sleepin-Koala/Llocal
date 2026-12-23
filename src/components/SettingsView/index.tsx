import { Check, Palette } from "lucide-react";
import { getCoreStore, ThemeId } from "../../stores/core";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  preview: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
  };
}

// Add new themes here after defining [data-theme="<id>"] in src/styles/theme.css
const THEMES: ThemeOption[] = [
  {
    id: "midnight",
    name: "Midnight",
    description: "Warm obsidian surfaces with amber gold accents.",
    preview: {
      bg: "#111110",
      surface: "#191918",
      accent: "#d5a66b",
      text: "#eae8e1",
    },
  },
];

export default function SettingsView() {
  const currentTheme = getCoreStore((s) => s.theme);
  const setTheme = getCoreStore((s) => s.setTheme);

  return (
    <div className="py-(--space-6) max-w-(--layout-content-max-width)">
      <header className="mb-(--space-6)">
        <h1 className="text-(length:--text-xl) font-medium text-(--color-text-primary)">
          Settings
        </h1>
        <p className="mt-(--space-1) text-(length:--text-sm) text-(--color-text-muted)">
          Customize how Llora looks and feels.
        </p>
      </header>

      <section aria-labelledby="theme-section-title" className="flex flex-col gap-(--space-4)">
        <div className="flex items-center gap-(--space-2)">
          <Palette size={16} strokeWidth={1.6} className="text-(--color-accent)" aria-hidden="true" />
          <h2
            id="theme-section-title"
            className="text-(length:--text-md) font-medium text-(--color-text-primary)"
          >
            Theme
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-(--space-4)">
          {THEMES.map((item) => {
            const isActive = currentTheme === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={isActive}
                className={`group flex flex-col text-left p-(--space-4) rounded-(--radius-md) bg-(--color-surface) border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "border-(--color-accent)"
                    : "border-(--color-border-subtle) hover:bg-(--color-surface-hover) hover:border-(--color-border)"
                }`}
              >
                {/* Mini Theme Preview */}
                <div
                  className="w-full h-24 rounded-(--radius-sm) p-(--space-3) mb-(--space-3) flex flex-col justify-between border border-white/10"
                  style={{ backgroundColor: item.preview.bg }}
                  aria-hidden="true"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.preview.accent }}
                    />
                    <div className="flex gap-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-white/15"
                        style={{ backgroundColor: item.preview.bg }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-white/15"
                        style={{ backgroundColor: item.preview.surface }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-white/15"
                        style={{ backgroundColor: item.preview.accent }}
                      />
                    </div>
                  </div>

                  <div
                    className="rounded-(--radius-sm) px-(--space-2) py-1.5 flex items-center gap-2"
                    style={{ backgroundColor: item.preview.surface }}
                  >
                    <span
                      className="h-1.5 w-16 rounded-full opacity-90"
                      style={{ backgroundColor: item.preview.text }}
                    />
                    <span
                      className="h-1.5 w-8 rounded-full ml-auto"
                      style={{ backgroundColor: item.preview.accent }}
                    />
                  </div>
                </div>

                {/* Title & Active Badge */}
                <div className="flex items-center justify-between gap-(--space-2) w-full">
                  <span className="text-(length:--text-base) font-medium text-(--color-text-primary)">
                    {item.name}
                  </span>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-(--space-2) py-0.5 rounded-(--radius-full) bg-(--color-accent-soft) text-(--color-accent) font-(family-name:--font-mono) text-(length:--text-2xs)">
                      <Check size={11} strokeWidth={2} aria-hidden="true" />
                      Active
                    </span>
                  )}
                </div>

                <span className="mt-(--space-1) text-(length:--text-xs) text-(--color-text-secondary)">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
