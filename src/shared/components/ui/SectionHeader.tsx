import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export interface SectionHeaderProps {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  action?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  caps?: boolean;
  className?: string;
}

export function SectionHeader({
  id,
  title,
  description,
  eyebrow,
  action,
  as: Heading = 'h2',
  caps = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between sm:gap-5',
        className,
      )}
    >
      <div className="max-w-2xl min-w-0">
        {eyebrow ? (
          <p className="text-accent-text mb-2.5 inline-flex items-center gap-2.5 text-xs font-semibold sm:mb-3.5 sm:text-sm">
            <span
              aria-hidden="true"
              className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border"
            />
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
            />
            <span>{eyebrow}</span>
          </p>
        ) : null}
        <Heading
          id={id}
          className={cn(
            'text-title text-fg font-semibold break-words',
            caps && 'caps-en',
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p className="text-lead text-fg-muted mt-3.5 max-w-xl break-words sm:mt-5">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
