import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockMatchMedia } from '@/test/setup';
import { renderApp } from '@/test/render';
import { HeroSection } from './HeroSection';

describe('HeroSection', () => {
  beforeEach(() => mockMatchMedia());
  afterEach(() => vi.useRealTimers());

  it('renders the Persian typewriter headline and CTAs first', () => {
    renderApp(<HeroSection />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('ما تیمی از');
    expect(h1).toHaveTextContent('ذهن های خلاق هستیم.');
    expect(h1.querySelector('.typewriter-caret')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده پروژه ها' })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByRole('link', { name: 'گفتگو کنیم' })).toHaveAttribute(
      'href',
      '/#contact',
    );
    expect(screen.getByText('عضو تیم')).toBeInTheDocument();
  });

  it('renders the English typewriter headline and CTAs', async () => {
    renderApp(<HeroSection />, { locale: 'en' });
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('We are a team of');
    expect(h1).toHaveTextContent('Creative Minds.');
    expect(screen.getByRole('link', { name: 'Explore Projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByRole('link', { name: 'Try Contact Demo' })).toHaveAttribute(
      'href',
      '/#contact',
    );
    expect(
      await screen.findAllByRole('button', { name: /^Show slide \d of 4/ }),
    ).toHaveLength(4);
  });

  it('types characters over time and preserves full accessible text', () => {
    vi.useFakeTimers();
    renderApp(<HeroSection />, { locale: 'en' });
    const h1 = screen.getByRole('heading', { level: 1 });

    expect(h1).toHaveTextContent('Creative Minds.');

    act(() => {
      vi.advanceTimersByTime(360);
    });
    const caret = h1.querySelector('.typewriter-caret');
    const typedText = caret?.previousElementSibling?.textContent ?? '';
    expect(typedText.length).toBeGreaterThan(0);
    expect('Creative Minds.'.startsWith(typedText)).toBe(true);
  });

  it('keeps the typewriter static without cursor when prefers-reduced-motion is enabled', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'));
    vi.useFakeTimers();
    renderApp(<HeroSection />, { locale: 'en' });
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Creative Minds.');
    expect(h1.querySelector('.typewriter-caret')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(h1).toHaveTextContent('Creative Minds.');
  });

  it('moves with next/previous buttons and displays verified PRISM4 members', async () => {
    renderApp(<HeroSection />, { locale: 'en' });
    await screen.findByRole('button', { name: 'Next slide' });
    expect(screen.getByRole('button', { name: /Show slide 1 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByText('Arman Gholamali')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByText('Armin Panahi')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(screen.getByRole('button', { name: /Show slide 4 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByText('Amirhossein Feizi')).toBeInTheDocument();
  });

  it('selecting a member on the stage changes the slide', async () => {
    renderApp(<HeroSection />, { locale: 'en' });
    fireEvent.click(
      await screen.findByRole('button', {
        name: /Show Sam Ghorbani/,
      }),
    );
    expect(screen.getByRole('button', { name: /Show slide 3 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByText('Sam Ghorbani')).toBeInTheDocument();
  });

  it('arrow keys follow the reading direction (LTR)', async () => {
    renderApp(<HeroSection />, { locale: 'en' });
    const next = await screen.findByRole('button', { name: 'Next slide' });
    fireEvent.keyDown(next, { key: 'ArrowRight' });
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    fireEvent.keyDown(next, { key: 'End' });
    expect(screen.getByRole('button', { name: /Show slide 4 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    fireEvent.keyDown(next, { key: 'Home' });
    expect(screen.getByRole('button', { name: /Show slide 1 of 4/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('arrow keys are mirrored in RTL: ArrowLeft goes forward', async () => {
    renderApp(<HeroSection />);
    const next = await screen.findByRole('button', { name: 'اسلاید بعدی' });
    fireEvent.keyDown(next, { key: 'ArrowLeft' });
    expect(screen.getByRole('button', { name: /نمایش اسلاید ۲ از ۴/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
    fireEvent.keyDown(next, { key: 'ArrowRight' });
    expect(screen.getByRole('button', { name: /نمایش اسلاید ۱ از ۴/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('lets the user pause autoplay', async () => {
    renderApp(<HeroSection />, { locale: 'en' });
    fireEvent.click(await screen.findByRole('button', { name: 'Pause autoplay' }));
    expect(screen.getByRole('button', { name: 'Start autoplay' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('renders both lines of the two-line slogan when prefers-reduced-motion is enabled', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'));
    renderApp(<HeroSection />, { locale: 'en' });
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Creative Minds.');
    expect(h1).toHaveTextContent('Building What’s Next.');
  });

  it('selects lightweight hero profile on tablet with modest hardware capabilities', () => {
    mockMatchMedia((query) => query === '(min-width: 768px)');
    const origCores = navigator.hardwareConcurrency;
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 2,
    });
    const { container } = renderApp(<HeroSection />, { locale: 'en' });
    const hero = container.querySelector('#top');
    expect(hero).toHaveAttribute('data-perf', 'lite');
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: origCores,
    });
  });
});
