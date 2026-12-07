import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, GithubIcon, LinkedinIcon } from '@/shared/components/icons';
import { MemberPhoto } from '@/shared/components/media/MemberPhoto';
import { IconButton } from '@/shared/components/ui/IconButton';
import { fmt, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import type { Member } from '@/shared/types';
import { cn } from '@/shared/utils/cn';

interface MemberCardProps {
  member: Member;
  index?: number;
  showBio?: boolean;
  className?: string;
}

export function MemberCard({
  member,
  index,
  showBio = false,
  className,
}: MemberCardProps) {
  const { t, locale } = useI18n();
  const { github, linkedin } = member.socials;
  return (
    <article
      className={cn(
        'group rounded-card border-line bg-surface shadow-card relative flex h-full w-full min-w-0 flex-col overflow-hidden border',
        'hover:border-accent/55 transition-[border-color,transform] duration-300 hover:-translate-y-1 active:scale-[0.985]',
        'has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-4 has-[h3_a:focus-visible]:outline-(--focus-ring)',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(255_114_0/0.72),rgb(107_124_255/0.45),transparent)] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="border-line bg-surface-raised relative aspect-[4/3.5] w-full overflow-hidden border-b sm:aspect-[4/4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgb(255_114_0/0.16),transparent_68%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        />
        <MemberPhoto
          member={member}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 82vw"
          className="relative size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
        />
        <div
          aria-hidden="true"
          className="from-accent/30 pointer-events-none absolute inset-0 bg-linear-to-t via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="border-prism-300/75 pointer-events-none absolute start-3 top-3 size-3 scale-75 border-s border-t opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="border-prism-300/75 pointer-events-none absolute end-3 bottom-3 size-3 scale-75 border-e border-b opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-4 pt-4 pb-4.5 sm:px-5 sm:pt-5 sm:pb-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-heading text-fg group-hover:text-accent-text min-w-0 font-semibold break-words transition-colors duration-200">
            <Link
              to={`/team/${member.id}`}
              aria-label={fmt(t.team.profile, { name: member.name })}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {member.name}
            </Link>
          </h3>
          {index !== undefined ? (
            <span className="text-fg-subtle shrink-0 pt-1 text-xs font-semibold tabular-nums">
              {formatNumber(index + 1, locale, 2)}
            </span>
          ) : null}
        </div>

        <p className="text-accent-text mt-1.5 text-sm font-medium">{member.role}</p>

        {member.skills.length > 0 ? (
          <ul
            className="text-fg-subtle mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium"
            aria-label={t.a11y.focusAreas}
          >
            {member.skills.map((skill, idx) => (
              <Fragment key={skill}>
                {idx > 0 ? <li aria-hidden="true">·</li> : null}
                <li dir="ltr">{skill}</li>
              </Fragment>
            ))}
          </ul>
        ) : null}

        {showBio ? (
          <p className="text-fg-muted mt-3 line-clamp-3 text-sm">{member.bio}</p>
        ) : null}

        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="relative z-10 flex gap-1.5">
            {github ? (
              <IconButton
                href={github}
                label={fmt(t.team.github, { name: member.name })}
                variant="outline"
                size="sm"
              >
                <GithubIcon size={16} />
              </IconButton>
            ) : null}
            {linkedin ? (
              <IconButton
                href={linkedin}
                label={fmt(t.team.linkedin, { name: member.name })}
                variant="outline"
                size="sm"
              >
                <LinkedinIcon size={16} />
              </IconButton>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="bg-accent-soft text-accent-text group-hover:text-accent-fg grid size-10 place-items-center rounded-full transition duration-300 group-hover:bg-[linear-gradient(135deg,#ff5a00,#ffb000)]"
          >
            <ArrowRightIcon
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
