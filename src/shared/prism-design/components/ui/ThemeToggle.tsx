import { MoonIcon, SunIcon } from '../icons/index'
import { useI18n } from '../../hooks/useI18n'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'
  const label = isDark ? t.a11y.switchToLight : t.a11y.switchToDark

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'group relative inline-flex size-11 shrink-0 items-center justify-center rounded-xl lg:size-10',
        'border-line-strong/80 bg-surface/85 dark:bg-surface-raised/80 text-fg-muted border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]',
        'transition-[color,border-color,background-color,transform] duration-200 active:scale-95',
        isDark ? 'hover:border-accent/45 hover:bg-accent/10 hover:text-accent-text' : 'hover:border-[var(--header-blue)]/40 hover:bg-[var(--header-blue)]/8 hover:text-[var(--header-blue)]',
        className,
      )}
    >
      <span className="relative grid size-[18px] place-items-center" aria-hidden="true">
        <SunIcon
          size={18}
          className={cn(
            'col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            isDark ? 'text-prism-300 group-hover:text-prism-400 scale-100 rotate-0 opacity-100' : 'scale-50 rotate-90 opacity-0',
          )}
        />
        <MoonIcon
          size={18}
          className={cn(
            'col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            !isDark ? 'text-[var(--header-blue)] scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0',
          )}
        />
      </span>
    </button>
  )
}
