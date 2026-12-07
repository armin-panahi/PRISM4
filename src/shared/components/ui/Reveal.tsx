import { m, useReducedMotion } from 'motion/react';
import { useMemo, type ReactNode } from 'react';
import {
  buildRevealVariants,
  PRISM_VIEWPORT,
  type RevealKind,
} from '@/shared/animations/presets';
import { useI18n } from '@/shared/hooks/useI18n';

interface RevealProps {
  kind?: RevealKind;
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ kind = 'fadeUp', delay = 0, className, children }: RevealProps) {
  const reducedMotion = useReducedMotion();
  const { dir } = useI18n();
  const dirNum = dir === 'rtl' ? -1 : 1;
  const variants = useMemo(
    () => buildRevealVariants(kind, dirNum, delay / 1000),
    [kind, dirNum, delay],
  );

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={PRISM_VIEWPORT}
      className={className}
    >
      {children}
    </m.div>
  );
}
