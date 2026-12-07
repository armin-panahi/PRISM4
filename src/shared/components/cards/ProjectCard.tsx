import { Fragment } from 'react';
import { ArrowUpRightIcon } from '@/shared/components/icons';
import { CoverImage } from '@/shared/components/media/CoverImage';
import { SmartLink } from '@/shared/components/ui/SmartLink';
import { formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import type { Project } from '@/shared/types';
import { resolveImage } from '@/shared/utils/assets';
import { cn } from '@/shared/utils/cn';

interface ProjectCardProps {
  project: Project;
  index?: number;
  featured?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  index,
  featured = false,
  className,
}: ProjectCardProps) {
  const { t, locale } = useI18n();

  return (
    <article
      className={cn(
        'group rounded-card border-line bg-surface shadow-card relative flex h-full w-full min-w-0 flex-col overflow-hidden border',
        'hover:border-accent/55 transition-[border-color,transform] duration-300 hover:-translate-y-1 active:scale-[0.99]',
        featured &&
          'md:grid md:grid-cols-[1.08fr_1fr] md:items-stretch lg:grid-cols-[1.22fr_1fr]',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.78),rgb(255_176_0/0.65),rgb(107_124_255/0.45),transparent)] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        className={cn(
          'border-line bg-surface-raised relative aspect-[16/10] w-full overflow-hidden border-b',
          featured &&
            'md:aspect-auto md:h-full md:min-h-[20rem] md:border-e md:border-b-0 lg:min-h-[23rem]',
        )}
      >
        <CoverImage
          src={
            project.image ? { src: project.image } : resolveImage('projects', project.id)
          }
          variant={project.cover}
          loading="eager"
          sizes={
            featured
              ? '(min-width: 1024px) 54vw, (min-width: 768px) 48vw, 92vw'
              : '(min-width: 1024px) 44vw, (min-width: 640px) 46vw, 88vw'
          }
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_100%,rgb(255_90_0/0.24),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col p-5 sm:p-6',
          featured && 'md:justify-between md:p-7 lg:p-9',
        )}
      >
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              {index !== undefined ? (
                <span className="text-accent-text block text-xs font-semibold tabular-nums">
                  {formatNumber(index + 1, locale, 2)}
                </span>
              ) : null}
              <h3
                className={cn(
                  'text-fg group-hover:text-accent-text mt-1.5 font-semibold break-words transition-colors duration-200',
                  featured ? 'text-title' : 'text-heading',
                )}
              >
                <SmartLink
                  href={project.href}
                  className="outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {project.title}
                </SmartLink>
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="border-line-strong text-fg-muted group-hover:text-accent-fg grid size-10 shrink-0 place-items-center rounded-full border transition duration-200 group-hover:border-transparent group-hover:bg-[linear-gradient(135deg,#ff5a00,#ffb000)]"
            >
              <ArrowUpRightIcon size={18} className="rtl:-scale-x-100" />
            </span>
          </div>

          <p
            className={cn(
              'text-fg-muted mt-3.5 break-words',
              featured
                ? 'text-lead'
                : 'line-clamp-3 text-sm leading-[1.8] sm:text-[0.9375rem]',
            )}
          >
            {project.summary}
          </p>
        </div>

        <div className="border-line/70 mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <ul
            className="text-fg-subtle flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium"
            aria-label={t.a11y.technologies}
          >
            {project.technologies.map((tech, techIdx) => (
              <Fragment key={tech}>
                {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                <li dir="ltr">{tech}</li>
              </Fragment>
            ))}
          </ul>

          {featured ? (
            <span
              aria-hidden="true"
              className="text-accent-text shrink-0 text-xs font-semibold"
            >
              {t.projects.explore}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
