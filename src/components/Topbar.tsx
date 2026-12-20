import { Search } from "lucide-react";

export function TopBar() {

  return (
    <header className="flex items-center justify-between gap-[var(--space-6)] flex-none h-[var(--layout-topbar-height)] px-[var(--layout-gutter)] border-b border-solid border-b-[var(--color-border-subtle)]">
      {/* Search Form */}
      

      {/* Aside Section */}
      <div className="flex items-center gap-[var(--space-4)]">
        <p className="flex items-center gap-[var(--space-2)] font-(family-name:--font-mono) text-(length:--text-2xs) tracking-[0.04em] text-[var(--color-text-muted)] whitespace-nowrap" aria-live="polite">
          <span
            className="w-[5px] h-[5px] rounded-full bg-[var(--color-success)]"
            aria-hidden="true"
          />
        </p>
      </div>
    </header>
  );
}
