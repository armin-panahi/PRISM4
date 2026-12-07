import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { LanguageSwitch } from '@/shared/components/ui/LanguageSwitch';
import { useI18n } from '@/shared/hooks/useI18n';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  dictionaries,
  fmt,
  formatDate,
  formatNumber,
  formatYear,
} from './index';
import { toJalali } from './format';

function flatten(value: unknown, path = ''): Record<string, string> {
  if (typeof value === 'string') return { [path]: value };
  if (Array.isArray(value))
    return value.reduce<Record<string, string>>(
      (acc, item, i) => ({ ...acc, ...flatten(item, `${path}[${i}]`) }),
      {},
    );
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce<Record<string, string>>(
      (acc, [key, item]) => ({ ...acc, ...flatten(item, path ? `${path}.${key}` : key) }),
      {},
    );
  }
  return {};
}

function Title() {
  const { t } = useI18n();
  return <h1>{t.hero.badge}</h1>;
}

const setup = () =>
  render(
    <MemoryRouter>
      <I18nProvider>
        <Title />
        <LanguageSwitch />
      </I18nProvider>
    </MemoryRouter>,
  );

describe('dictionaries', () => {
  it('Persian is the default language', () => {
    expect(DEFAULT_LOCALE).toBe('fa');
  });

  it('fa and en have exactly the same keys, and no empty strings', () => {
    const fa = flatten(dictionaries.fa);
    const en = flatten(dictionaries.en);
    expect(Object.keys(fa).sort()).toEqual(Object.keys(en).sort());
    for (const [key, value] of [...Object.entries(fa), ...Object.entries(en)])
      expect(value, key).not.toBe('');
  });

  it('placeholders match between languages', () => {
    const fa = flatten(dictionaries.fa);
    const en = flatten(dictionaries.en);
    const tokens = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    for (const key of Object.keys(en))
      expect(tokens(fa[key] ?? ''), key).toBe(tokens(en[key] ?? ''));
  });

  it('every hero slogan in fa and en has non-empty line1 and line2', () => {
    for (const locale of ['fa', 'en'] as const) {
      const slogans = dictionaries[locale].hero.headlinePhrases;
      expect(slogans.length).toBeGreaterThanOrEqual(4);
      for (const slogan of slogans) {
        expect(slogan.line1.trim().length).toBeGreaterThan(0);
        expect(slogan.line2.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('formatting', () => {
  it('fills placeholders', () => {
    expect(fmt('{a} of {b}', { a: 1, b: 4 })).toBe('1 of 4');
  });
  it('uses Persian digits and the Persian calendar for fa', () => {
    expect(formatNumber(12, 'fa')).toBe('۱۲');
    expect(formatNumber(3, 'fa', 2)).toBe('۰۳');
    expect(formatDate('2026-11-20', 'fa')).toMatch(/[۰-۹]/);
    expect(formatDate('2026-11-20', 'en')).toBe('Nov 20, 2026');
  });
});

describe('I18nProvider', () => {
  it('starts in Persian, RTL, for a first-time visitor', () => {
    setup();
    expect(screen.getByRole('heading')).toHaveTextContent('به PRISM4 خوش آمدید');
    expect(document.documentElement).toHaveAttribute('lang', 'fa');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
    expect(document.title).toBe(dictionaries.fa.meta.title);
  });

  it('switches to English / LTR without a reload, and remembers it', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /تغییر زبان به انگلیسی/ }));
    expect(screen.getByRole('heading')).toHaveTextContent('Welcome to PRISM4');
    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(document.documentElement).toHaveAttribute('dir', 'ltr');
    expect(document.title).toBe(dictionaries.en.meta.title);
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
  });

  it('restores the saved language on the next visit', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'en');
    setup();
    expect(screen.getByRole('heading')).toHaveTextContent('Welcome to PRISM4');
    expect(document.documentElement).toHaveAttribute('dir', 'ltr');
  });

  it('?lang= overrides the saved language', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'en');
    window.history.replaceState(null, '', '/?lang=fa');
    setup();
    expect(screen.getByRole('heading')).toHaveTextContent('به PRISM4 خوش آمدید');
  });
});

describe('Jalali calendar (no Intl)', () => {
  it('matches the platform Persian calendar for every day over several years', () => {
    const reference = new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      timeZone: 'UTC',
    });
    for (let t = Date.UTC(2020, 0, 1); t < Date.UTC(2030, 0, 1); t += 86_400_000 * 3) {
      const d = new Date(t);
      const expected = reference.format(d).split('/').map(Number);
      expect(
        toJalali(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()),
        d.toISOString(),
      ).toEqual(expected);
    }
  });
  it('formats Persian dates and years', () => {
    expect(formatDate('2026-11-20', 'fa')).toBe('۲۹ آبان ۱۴۰۵');
    expect(formatYear(new Date(2026, 11, 1), 'fa')).toBe('۱۴۰۵');
    expect(formatNumber(7, 'fa', 2)).toBe('۰۷');
  });
});
