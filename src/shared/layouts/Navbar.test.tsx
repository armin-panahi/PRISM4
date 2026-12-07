import { domAnimation, LazyMotion } from 'motion/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { mockMatchMedia } from '@/test/setup';
import { Navbar } from './Navbar';

const renderNavbar = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <I18nProvider>
        <ThemeProvider>
          <LazyMotion features={domAnimation}>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              Main Content
            </main>
          </LazyMotion>
        </ThemeProvider>
      </I18nProvider>
    </MemoryRouter>,
  );

describe('Navbar', () => {
  beforeEach(() => {
    mockMatchMedia();
    document.body.style.overflow = '';
  });

  it('keeps the header permanently fixed and renders desktop navigation with active route', () => {
    const { container } = renderNavbar('/projects');
    const header = container.querySelector('header');
    expect(header).toHaveClass('fixed', 'inset-x-0', 'top-0');

    const activeLinks = screen.getAllByRole('link', { name: 'پروژه ها', hidden: true });
    expect(activeLinks.some((link) => link.getAttribute('aria-current') === 'page')).toBe(
      true,
    );
  });

  it('integrates Skip to Main Content inside the header and focuses #main-content cleanly', () => {
    renderNavbar('/');
    const skipLink = screen.getByRole('link', { name: 'پرش به محتوای اصلی' });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const mainEl = document.getElementById('main-content')!;
    const scrollIntoViewMock = vi.fn();
    mainEl.scrollIntoView = scrollIntoViewMock;

    fireEvent.click(skipLink);

    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
    expect(document.activeElement).toBe(mainEl);
  });

  it('toggles the tablet hamburger menu, locks body scroll, and closes on Escape', () => {
    renderNavbar('/');
    const trigger = screen.getByRole('button', { name: 'باز کردن منو', hidden: true });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-label', 'بستن منو');
    expect(document.getElementById('tablet-nav-menu')).toHaveAttribute(
      'aria-hidden',
      'false',
    );
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('tablet-nav-menu')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('closes the tablet menu when a drawer navigation link is clicked', () => {
    renderNavbar('/');
    const trigger = screen.getByRole('button', { name: 'باز کردن منو', hidden: true });
    fireEvent.click(trigger);
    const menu = document.getElementById('tablet-nav-menu')!;
    const teamLink = Array.from(menu.querySelectorAll('a')).find(
      (a) => a.getAttribute('href') === '/team',
    )!;

    fireEvent.click(teamLink);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
