import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';

const chipBase =
  'inline-grid h-8 min-w-8 sm:h-7 sm:min-w-8.5 place-items-center rounded-full px-2 text-[0.78rem] tracking-wide transition-[color,background-color,box-shadow,transform] duration-200';

const chipActive =
  'bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] font-bold text-accent-fg shadow-[0_3px_10px_-2px_rgb(255_95_0/0.55),inset_0_1px_0_rgb(255_255_255/0.35)]';

const chipIdle = 'font-semibold text-fg-muted group-hover:text-fg';

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, toggleLocale, t } = useI18n();
  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={cn(
        'group inline-flex h-11 shrink-0 items-center gap-0.5 rounded-full md:h-9',
        'border-line-strong/75 bg-surface/65 border px-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]',
        'transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-95',
        'hover:border-accent/60 hover:shadow-[0_0_18px_-4px_rgb(255_114_0/0.38)]',
        className,
      )}
    >
      <span
        lang="fa"
        className={cn(
          chipBase,
          locale === 'fa' ? cn(chipActive, 'max-sm:hidden') : chipIdle,
        )}
      >
        FA
      </span>
      <span
        lang="en"
        className={cn(
          chipBase,
          locale === 'en' ? cn(chipActive, 'max-sm:hidden') : chipIdle,
        )}
      >
        EN
      </span>
      {}
      <span className="sr-only">{t.a11y.switchLanguage}</span>
    </button>
  );
}
