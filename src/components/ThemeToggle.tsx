export type VulgoneTheme = 'stone' | 'light';

interface ThemeToggleProps {
  theme: VulgoneTheme;
  onChange: (theme: VulgoneTheme) => void;
  variant?: 'surface' | 'dark';
}

export function ThemeToggle({ theme, onChange, variant = 'surface' }: ThemeToggleProps) {
  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label="Theme selection"
      className="inline-flex items-center gap-0.5 rounded-md p-0.5 text-[11px] font-medium"
      style={{
        backgroundColor: isDark ? 'var(--vg-band-surface)' : 'var(--vg-surface-muted)',
        border: `1px solid ${isDark ? 'var(--vg-band-border)' : 'var(--vg-hairline)'}`,
      }}
    >
      {(
        [
          { id: 'stone', label: 'Stone' },
          { id: 'light', label: 'Light' },
        ] as const
      ).map((option) => {
        const active = theme === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            className="rounded px-2.5 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: active
                ? isDark
                  ? 'var(--vg-band-elevated)'
                  : 'var(--vg-surface)'
                : 'transparent',
              color: active
                ? isDark
                  ? 'var(--vg-band-ink)'
                  : 'var(--vg-ink)'
                : isDark
                  ? 'var(--vg-band-muted)'
                  : 'var(--vg-ink-muted)',
              boxShadow: active ? '0 1px 2px rgba(20,16,12,0.10)' : 'none',
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
