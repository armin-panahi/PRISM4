import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';

export type IconButtonVariant = 'ghost' | 'outline' | 'solid';
export type IconButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonBase {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  className?: string;
  children: ReactNode;
}

type Omitted = keyof IconButtonBase | 'aria-label';
type AsButton = IconButtonBase &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, Omitted> & {
    to?: undefined;
    href?: undefined;
  };
type AsRouterLink = IconButtonBase &
  Omit<LinkProps, Omitted> & { to: LinkProps['to']; href?: undefined };
type AsAnchor = IconButtonBase &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, Omitted> & {
    href: string;
    to?: undefined;
  };

export type IconButtonProps = AsButton | AsRouterLink | AsAnchor;

const VARIANTS: Record<IconButtonVariant, string> = {
  ghost: 'text-fg-muted hover:bg-fg/8 hover:text-fg',
  outline:
    'border border-line-strong text-fg-muted hover:border-accent hover:text-accent-text',
  solid: 'bg-accent text-accent-fg hover:bg-accent-hover',
};

const SIZES: Record<IconButtonSize, string> = {
  sm: 'size-11 md:size-9',
  md: 'size-11',
  lg: 'size-12',
};

export function IconButton(props: IconButtonProps) {
  const { label, variant = 'ghost', size = 'md', className, children, ...rest } = props;
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center rounded-full transition active:scale-95',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (rest.to !== undefined) {
    const { to, ...linkRest } = rest as Omit<AsRouterLink, Omitted>;
    return (
      <Link to={to} aria-label={label} title={label} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if (rest.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AsAnchor, Omitted>;
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        aria-label={label}
        title={label}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { type = 'button', ...buttonRest } = rest as Omit<AsButton, Omitted>;
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={classes}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
