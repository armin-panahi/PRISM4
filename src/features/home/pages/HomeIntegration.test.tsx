import { act, render, screen } from '@testing-library/react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { routes } from '@/app/router';
import { LOCALE_STORAGE_KEY } from '@/i18n';
import { flushDeferred } from '@/shared/utils/deferQueue';
import { renderApp } from '@/test/render';
import { InsightsPreview } from '../components/InsightsPreview';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { TeamPreview } from '../components/TeamPreview';

describe('Home integration with shared data and router', () => {
  it('renders the four verified PRISM4 members with links to /team/:slug', async () => {
    renderApp(<TeamPreview />, { locale: 'en' });
    act(() => flushDeferred());

    expect(await screen.findByRole('link', { name: /Arman Gholamali/ })).toHaveAttribute(
      'href',
      '/team/arman-gholamali',
    );
    expect(screen.getByRole('link', { name: /Armin Panahi/ })).toHaveAttribute(
      'href',
      '/team/armin-panahi',
    );
    expect(screen.getByRole('link', { name: /Sam Ghorbani/ })).toHaveAttribute(
      'href',
      '/team/sam-ghorbani',
    );
    expect(screen.getByRole('link', { name: /Amirhossein Feizi/ })).toHaveAttribute(
      'href',
      '/team/amirhossein-feizi',
    );
  });

  it('renders clean empty states when projects and articles datasets are empty', () => {
    renderApp(
      <>
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
      { locale: 'en' },
    );
    expect(screen.getByText('No projects published yet')).toBeInTheDocument();
    expect(screen.getByText('No articles published yet')).toBeInTheDocument();
  });

  it('renders member detail scaffold on known /team/:slug and 404 on unknown entities/routes', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'en');

    const renderRoute = (entry: string) => {
      const memRouter = createMemoryRouter(routes, { initialEntries: [entry] });
      return render(
        <I18nProvider>
          <ThemeProvider>
            <MotionConfig reducedMotion="user">
              <LazyMotion features={domAnimation}>
                <RouterProvider router={memRouter} />
              </LazyMotion>
            </MotionConfig>
          </ThemeProvider>
        </I18nProvider>,
      );
    };

    const known = renderRoute('/team/arman-gholamali');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Arman Gholamali' }),
    ).toBeInTheDocument();
    known.unmount();

    for (const badRoute of [
      '/team/unknown-member',
      '/projects/unknown-project',
      '/blog/unknown-article',
      '/completely-unknown',
    ]) {
      const view = renderRoute(badRoute);
      expect(
        screen.getByRole('heading', { level: 1, name: 'Page not found' }),
        badRoute,
      ).toBeInTheDocument();
      view.unmount();
    }
  });
});
