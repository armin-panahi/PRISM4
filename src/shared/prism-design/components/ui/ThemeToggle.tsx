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
        'group relative inline-flex size-11 shrink-0 items-center justify-center rounded-xl',
        'border border-[#d7d7da] bg-[#fefefc]',
        'dark:border-[#36373e] dark:bg-[#13151b]',
        'transition-[border-color,background-color,transform] duration-200',
        'hover:border-accent/60 active:scale-95',
        className,
      )}
    >
      <span
        className="relative grid size-6 place-items-center"
        aria-hidden="true"
      >
        <SunIcon
          size={21}
          className={cn(
            'col-start-1 row-start-1 text-[#ffb629]',
            'transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            isDark
              ? 'scale-100 rotate-0 opacity-100'
              : 'scale-50 rotate-90 opacity-0',
          )}
        />

        <MoonIcon
          size={21}
          className={cn(
            'col-start-1 row-start-1 text-[#2d60bf]',
            'transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]',
            !isDark
              ? 'scale-100 rotate-0 opacity-100'
              : 'scale-50 -rotate-90 opacity-0',
          )}
        />
      </span>
    </button>
  )
}