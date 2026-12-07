import { MoonIcon, SunIcon } from '@/shared/components/icons';
import { useI18n } from '@/shared/hooks/useI18n';
import { useTheme } from '@/shared/hooks/useTheme';
import { cn } from '@/shared/utils/cn';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const label = isDark ? t.a11y.switchToLight : t.a11y.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'group relative inline-flex size-11 shrink-0 items-center justify-center rounded-full md:size-9',
        'border-line-strong/75 bg-surface/65 text-fg-muted border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]',
        'transition-[color,border-color,background-color,box-shadow,transform] duration-200 active:scale-95',
        'hover:border-accent/60 hover:bg-accent/10 hover:text-accent-text hover:shadow-[0_0_18px_-4px_rgb(255_114_0/0.45)]',
        className,
      )}
    >
      {}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_176_0/0.2),transparent_65%)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="relative grid size-[18px] place-items-center" aria-hidden="true">
        <SunIcon
          size={17}
          className={cn(
            'col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            isDark
              ? 'text-prism-300 group-hover:text-prism-400 scale-100 rotate-0 opacity-100'
              : 'scale-50 rotate-90 opacity-0',
          )}
        />
        <MoonIcon
          size={17}
          className={cn(
            'col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            !isDark
              ? 'text-fg group-hover:text-accent-text scale-100 rotate-0 opacity-100'
              : 'scale-50 -rotate-90 opacity-0',
          )}
        />
      </span>
    </button>
  );
}
