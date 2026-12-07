import { Fragment } from 'react';
import { ArrowRightIcon } from '@/shared/components/icons';
import { Avatar } from '@/shared/components/media/Avatar';
import { CoverImage } from '@/shared/components/media/CoverImage';
import { SmartLink } from '@/shared/components/ui/SmartLink';
import { fmt, formatDate, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import type { Article } from '@/shared/types';
import { resolveImage } from '@/shared/utils/assets';
import { cn } from '@/shared/utils/cn';

interface ArticleCardProps {
  article: Article;
  index?: number;
  featured?: boolean;
  framed?: boolean;
  className?: string;
}

export function ArticleCard({
  article,
  index,
  featured = false,
  framed = false,
  className,
}: ArticleCardProps) {
  const { t, locale } = useI18n();
  const isLead = featured || index === 0;
  const metadata = [
    {
      key: 'cat',
      content: <span className="text-accent-text font-semibold">{article.category}</span>,
    },
    {
      key: 'date',
      content: (
        <time dateTime={article.publishedAt}>
          {formatDate(article.publishedAt, locale)}
        </time>
      ),
    },
    {
      key: 'read',
      content: (
        <span>
          {fmt(t.insights.minRead, { n: formatNumber(article.readingMinutes, locale) })}
        </span>
      ),
    },
  ];

  return (
    <article
      className={cn(
        'group rounded-card bg-surface shadow-card hover:border-accent/55 relative flex h-full w-full min-w-0 flex-col overflow-hidden border transition-[border-color,transform] duration-300 hover:-translate-y-1 active:scale-[0.99]',
        isLead ? 'border-accent/30' : 'border-line',
        featured &&
          'md:grid md:grid-cols-[1.05fr_1fr] md:items-stretch lg:grid-cols-[1.15fr_1fr]',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.8),rgb(107_124_255/0.45),transparent)] transition-opacity duration-300',
          isLead
            ? 'opacity-90 group-hover:opacity-100'
            : 'opacity-0 group-hover:opacity-100',
        )}
      />

      <div
        className={cn(
          'bg-surface-raised relative w-full overflow-hidden',
          featured
            ? 'border-line aspect-[16/10] border-b md:aspect-auto md:h-full md:min-h-[19rem] md:border-e md:border-b-0 lg:min-h-[21rem]'
            : framed
              ? 'px-4 pt-4'
              : 'border-line aspect-[4/3] border-b',
        )}
      >
        <div
          className={cn(
            'relative size-full overflow-hidden',
            framed && !featured && 'rounded-control border-line aspect-[4/3] border',
          )}
        >
          <CoverImage
            src={
              article.image
                ? { src: article.image }
                : resolveImage('articles', article.id)
            }
            variant={article.cover}
            loading="eager"
            sizes={
              featured
                ? '(min-width: 1024px) 48vw, (min-width: 768px) 46vw, 92vw'
                : '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 88vw'
            }
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          />
        </div>
      </div>

      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col p-5 sm:p-6',
          featured && 'md:justify-between md:p-7 lg:p-9',
        )}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <div className="text-fg-subtle flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              {metadata.map((item, idx) => (
                <Fragment key={item.key}>
                  {idx > 0 ? <span aria-hidden="true">·</span> : null}
                  {item.content}
                </Fragment>
              ))}
            </div>
            {index !== undefined ? (
              <span className="text-fg-subtle shrink-0 text-[11px] font-semibold tabular-nums">
                {formatNumber(index + 1, locale, 2)}
              </span>
            ) : null}
          </div>

          <h3
            className={cn(
              'text-fg group-hover:text-accent-text mt-3.5 font-semibold break-words transition-colors duration-200',
              featured ? 'text-title sm:text-[1.85rem] lg:text-[2rem]' : 'text-heading',
            )}
          >
            <SmartLink
              href={article.href}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {article.title}
            </SmartLink>
          </h3>

          <p
            className={cn(
              'text-fg-muted mt-3.5 break-words',
              featured ? 'text-lead' : 'line-clamp-3 text-sm leading-[1.82]',
            )}
          >
            {article.excerpt}
          </p>
        </div>

        <div className="border-line/70 mt-6 flex items-center justify-between gap-3 border-t pt-4">
          <span className="text-fg-muted flex min-w-0 items-center gap-2 text-xs font-medium">
            <Avatar name={article.author} />
            <span className="truncate">{article.author}</span>
          </span>
          <span
            aria-hidden="true"
            className="text-accent-text inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold"
          >
            {t.insights.read}
            <ArrowRightIcon
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
