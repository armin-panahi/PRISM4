import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle';
import { THEME_STORAGE_KEY } from '@/shared/utils/theme';
import { mockMatchMedia } from '@/test/setup';
import { ThemeProvider } from './ThemeProvider';

const renderToggle = () =>
  render(
    <MemoryRouter>
      <I18nProvider>
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      </I18nProvider>
    </MemoryRouter>,
  );

describe('ThemeProvider', () => {
  beforeEach(() => mockMatchMedia());

  it('is dark by default, even with no system preference', () => {
    renderToggle();
    expect(document.documentElement).toHaveClass('dark');
    expect(screen.getByRole('button', { name: 'تغییر به تم روشن' })).toBeInTheDocument();
  });

  it('goes light only when the system explicitly prefers light', () => {
    mockMatchMedia((q) => q.includes('prefers-color-scheme: light'));
    renderToggle();
    expect(document.documentElement).not.toHaveClass('dark');
  });

  it('prefers a saved choice over the system preference', () => {
    mockMatchMedia((q) => q.includes('prefers-color-scheme: light'));
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    renderToggle();
    expect(document.documentElement).toHaveClass('dark');
  });

  it('toggles, updates the document and persists the choice', () => {
    renderToggle();
    fireEvent.click(screen.getByRole('button', { name: 'تغییر به تم روشن' }));
    expect(document.documentElement).not.toHaveClass('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    fireEvent.click(screen.getByRole('button', { name: 'تغییر به تم تاریک' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
