import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'

const chipBase =
  'inline-grid h-full min-w-0 flex-1 place-items-center rounded-lg px-1 text-sm font-bold transition-[color,background-color] duration-200'

const chipActive = 'bg-[#fe5b02] text-[#111111]'

const chipIdle = 'text-[#444448] dark:text-[#aaaab4]'

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, toggleLocale, t } = useI18n()

  return (
    <button
      type="button"
      dir="ltr"
      onClick={toggleLocale}
      className={cn(
        'group inline-flex h-11 w-[4.875rem] shrink-0 items-center gap-0.5 rounded-xl p-1',
        'border border-[#d7d7da] bg-[#fefefc]',
        'dark:border-[#36373e] dark:bg-[#13151b]',
        'transition-[border-color,background-color,transform] duration-200',
        'hover:border-accent/60 active:scale-95',
        className,
      )}
    >
      <span
        lang="en"
        className={cn(
          chipBase,
          locale === 'en' ? chipActive : chipIdle,
        )}
      >
        EN
      </span>

      <span
        lang="fa"
        className={cn(
          chipBase,
          locale === 'fa' ? chipActive : chipIdle,
        )}
      >
        FA
      </span>

      <span className="sr-only">{t.a11y.switchLanguage}</span>
    </button>
  )
}