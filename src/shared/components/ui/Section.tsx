import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';
import { Container, type ContainerProps } from './Container';

export interface SectionProps {
  id?: string;
  labelledBy?: string;
  tone?: 'base' | 'alt';
  size?: ContainerProps['size'];
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function Section({
  id,
  labelledBy,
  tone = 'base',
  size,
  className,
  innerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'py-section relative',
        tone === 'alt' && 'border-line bg-canvas-alt border-y',
        className,
      )}
    >
      <Container size={size} className={innerClassName}>
        {children}
      </Container>
    </section>
  );
}
