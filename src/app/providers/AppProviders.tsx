import { LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { I18nProvider } from './I18nProvider';
import { ThemeProvider } from './ThemeProvider';

const loadMotionFeatures = () =>
  import('@/shared/animations/motionFeatures').then((module) => module.default);

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <LazyMotion features={loadMotionFeatures}>{children}</LazyMotion>
        </MotionConfig>
      </ThemeProvider>
    </I18nProvider>
  );
}
