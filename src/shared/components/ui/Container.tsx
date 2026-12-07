import { createElement, type ComponentPropsWithoutRef, type ElementType } from 'react';
import { cn } from '@/shared/utils/cn';

const WIDTHS = {
  narrow: 'max-w-narrow',
  content: 'max-w-content',
  page: 'max-w-page',
} as const;

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  size?: keyof typeof WIDTHS;
  as?: ElementType;
}

export function Container({
  size = 'page',
  as = 'div',
  className,
  ...props
}: ContainerProps) {
  return createElement(as, {
    className: cn('mx-auto w-full px-gutter', WIDTHS[size], className),
    ...props,
  });
}
