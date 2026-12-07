import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export interface BadgeProps {
  variant?: 'accent' | 'outline' | 'muted';
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANTS = {
  accent: 'border-accent/30 bg-accent-soft text-fg',
  outline: 'border-line-strong text-fg-muted',
  muted: 'border-transparent bg-fg/6 text-fg-muted',
} as const;

export function Badge({
  variant = 'accent',
  dot = false,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8125rem] leading-5 font-medium',
        VARIANTS[variant],
        className,
      )}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="bg-accent size-1.5 rounded-full shadow-[0_0_8px_var(--accent)]"
        />
      ) : null}
      {children}
    </span>
  );
}
