import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { LOCALE_STORAGE_KEY, type Locale } from '@/i18n';

export function renderApp(
  ui: ReactElement,
  { locale, route = '/' }: { locale?: Locale; route?: string } = {},
) {
  if (locale) window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  return render(
    <MemoryRouter initialEntries={[route]}>
      <I18nProvider>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation}>{ui}</LazyMotion>
          </MotionConfig>
        </ThemeProvider>
      </I18nProvider>
    </MemoryRouter>,
  );
}
