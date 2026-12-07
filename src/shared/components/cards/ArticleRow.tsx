import { ArrowRightIcon } from '@/shared/components/icons';
import { CoverImage } from '@/shared/components/media/CoverImage';
import { SmartLink } from '@/shared/components/ui/SmartLink';
import { fmt, formatDate, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import type { Article } from '@/shared/types';
import { resolveImage } from '@/shared/utils/assets';
import { cn } from '@/shared/utils/cn';

export function ArticleRow({
  article,
  className,
}: {
  article: Article;
  className?: string;
}) {
  const { t, locale } = useI18n();
  return (
    <article
      className={cn(
        'group border-line relative grid gap-5 border-b py-7 sm:grid-cols-[11.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:py-8',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      {}
      <span
        aria-hidden="true"
        className="bg-accent absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
      />
      <div className="rounded-control border-line relative aspect-[16/10] overflow-hidden border sm:aspect-[4/3]">
        <CoverImage
          src={
            article.image ? { src: article.image } : resolveImage('articles', article.id)
          }
          variant={article.cover}
          sizes="(min-width: 640px) 184px, 92vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </div>

      <div className="min-w-0">
        <div className="text-fg-subtle flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="text-accent-text font-medium">{article.category}</span>
          <span aria-hidden="true" className="bg-line-strong h-3.5 w-px" />
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt, locale)}
          </time>
          <span aria-hidden="true" className="bg-line-strong h-3.5 w-px" />
          <span>
            {fmt(t.insights.minRead, { n: formatNumber(article.readingMinutes, locale) })}
          </span>
        </div>
        <h3 className="text-heading text-fg mt-2.5 font-semibold">
          <SmartLink
            href={article.href}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {article.title}
          </SmartLink>
        </h3>
        <p className="text-fg-muted mt-2 line-clamp-2 max-w-2xl">{article.excerpt}</p>
        <span
          aria-hidden="true"
          className="text-accent-text mt-4 inline-flex items-center gap-1.5 text-sm font-medium sm:hidden"
        >
          {t.insights.read}
          <ArrowRightIcon size={16} className="rtl:-scale-x-100" />
        </span>
      </div>

      <span
        aria-hidden="true"
        className="border-line-strong text-fg-muted group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg hidden size-12 place-items-center rounded-full border transition duration-300 sm:grid"
      >
        <ArrowRightIcon
          size={20}
          className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
        />
      </span>
    </article>
  );
}
