import { Check, Palette, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PORTFOLIO_THEMES,
  ThemeId,
  getThemeById,
} from '../data/themes';

interface ThemeSelectorProps {
  currentThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
}

export function ThemeSelector({
  currentThemeId,
  onSelectTheme,
}: ThemeSelectorProps) {
  const [open, setOpen] = useState(false);
  const activeTheme = getThemeById(currentThemeId);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Change theme (Current: ${activeTheme.name})`}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 hover:border-[var(--accent-primary)]"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <span
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
          style={{
            background: `linear-gradient(135deg, ${activeTheme.swatches[0]} 50%, ${activeTheme.swatches[2]} 50%)`,
            borderColor: 'var(--border-strong)',
          }}
          aria-hidden="true"
        />
        <Palette className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
        <span className="hidden sm:inline">{activeTheme.name}</span>
        <span className="sm:hidden">Themes</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-panel-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-modal)',
            }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6 sm:py-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <p
                  className="font-display text-xs font-semibold tracking-[0.16em] uppercase"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  Theme Customization
                </p>
                <h2
                  id="theme-panel-title"
                  className="font-display mt-0.5 text-xl font-bold sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Select Portfolio Theme
                </h2>
                <p
                  className="mt-1 text-xs sm:text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  10 curated colour palettes. Changes apply immediately and save
                  automatically.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close theme selector"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-primary)]"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* 10 Theme Swatch Preview Grid */}
            <div className="grid gap-3.5 p-5 sm:grid-cols-2 sm:p-6">
              {PORTFOLIO_THEMES.map((theme) => {
                const isSelected = theme.id === currentThemeId;
                const [bgSwatch, surfaceSwatch, accentSwatch] = theme.swatches;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme.id)}
                    aria-pressed={isSelected}
                    className="group flex cursor-pointer items-center gap-4 rounded-xl border p-4 text-left transition-all duration-150 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--accent-soft)'
                        : 'var(--bg-surface-alt)',
                      borderColor: isSelected
                        ? 'var(--accent-primary)'
                        : 'var(--border-subtle)',
                    }}
                  >
                    {/* Mini Theme Preview Window */}
                    <div
                      className="flex h-16 w-20 shrink-0 flex-col justify-between overflow-hidden rounded-lg border p-2"
                      style={{
                        backgroundColor: bgSwatch,
                        borderColor: isSelected
                          ? accentSwatch
                          : 'rgba(128,128,128,0.28)',
                      }}
                      aria-hidden="true"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-1.5 w-6 rounded-full"
                          style={{ backgroundColor: accentSwatch }}
                        />
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: accentSwatch }}
                        />
                      </div>
                      <div
                        className="rounded p-1.5"
                        style={{ backgroundColor: surfaceSwatch }}
                      >
                        <div className="flex gap-1">
                          <span
                            className="h-2.5 w-2.5 rounded-sm"
                            style={{ backgroundColor: bgSwatch }}
                          />
                          <span
                            className="h-2.5 w-2.5 rounded-sm"
                            style={{ backgroundColor: surfaceSwatch, border: `1px solid ${accentSwatch}` }}
                          />
                          <span
                            className="h-2.5 w-2.5 rounded-sm"
                            style={{ backgroundColor: accentSwatch }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Theme Name, Swatches & Status */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-display truncate text-sm font-bold sm:text-base"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {theme.name}
                        </span>
                        {isSelected && (
                          <span
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Active</span>
                          </span>
                        )}
                      </div>

                      <p
                        className="mt-0.5 truncate text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {theme.paletteSummary}
                      </p>

                      {/* 3 Swatch Dots */}
                      <div className="mt-2.5 flex items-center gap-2">
                        {theme.swatches.map((hex, idx) => (
                          <span
                            key={`${theme.id}-${idx}`}
                            className="h-3.5 w-6 rounded border"
                            style={{
                              backgroundColor: hex,
                              borderColor: 'rgba(128,128,128,0.35)',
                            }}
                            title={hex}
                          />
                        ))}
                        <span
                          className="ml-auto text-[11px] font-medium"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {theme.isDark ? 'Dark' : 'Light'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
