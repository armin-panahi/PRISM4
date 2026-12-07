import { cn } from '@/shared/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'btn-prism-sheen bg-[linear-gradient(135deg,#ff5a00_0%,#ff7600_52%,#ffa200_100%)] text-accent-fg shadow-cta hover:brightness-105 hover:shadow-glow',
  secondary:
    'border border-line-strong bg-surface/65 text-fg backdrop-blur hover:border-accent/70 hover:text-accent-text',
  ghost: 'text-fg-muted hover:bg-fg/5 hover:text-fg',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-11 gap-1.5 px-4 text-sm md:h-9',
  md: 'h-11 gap-2 px-5 text-[0.9375rem]',
  lg: 'h-[3.25rem] gap-2.5 px-7 text-base',
};

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className?: string,
) {
  return cn(
    'group/btn inline-flex shrink-0 items-center justify-center rounded-control font-semibold whitespace-nowrap select-none',
    'transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className,
  );
}
