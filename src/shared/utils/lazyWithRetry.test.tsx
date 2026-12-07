import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LazyBoundary } from '@/shared/components/ui/LazyBoundary';
import { renderApp } from '@/test/render';
import { lazyWithRetry, retryDynamicImport } from './lazyWithRetry';

describe('lazyWithRetry and LazyBoundary', () => {
  it('retries failed dynamic imports until resolved', async () => {
    let attempts = 0;
    const mod = await retryDynamicImport(
      async () => {
        attempts += 1;
        if (attempts < 2) {
          throw new TypeError('Failed to fetch dynamically imported module');
        }
        return { default: () => null };
      },
      { retries: 2, delayMs: 0 },
    );

    expect(attempts).toBe(2);
    expect(typeof mod.default).toBe('function');
  });

  it('catches failed lazy chunk inside LazyBoundary and recovers on retry', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldFail = true;

    const FlakyLazy = lazyWithRetry(
      async () => {
        if (shouldFail) {
          throw new TypeError('Failed to fetch dynamically imported module');
        }
        return { default: () => <p>Recovered section content</p> };
      },
      { retries: 0, delayMs: 0 },
    );

    renderApp(
      <LazyBoundary fallback={<div>Loading…</div>}>
        <FlakyLazy />
      </LazyBoundary>,
      { locale: 'en' },
    );

    expect(
      await screen.findByText('This section could not be loaded.'),
    ).toBeInTheDocument();

    shouldFail = false;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Recovered section content')).toBeInTheDocument();
    spy.mockRestore();
  });
});
