import { en } from './en';
import { fa } from './fa';
import type { Dictionary, Direction, Locale } from './types';

export type { Dictionary, Direction, Locale } from './types';
export { fmt, formatDate, formatNumber, formatYear } from './format';

export const DEFAULT_LOCALE: Locale = 'fa';
export const LOCALE_STORAGE_KEY = 'prism4-lang';

export const dictionaries: Record<Locale, Dictionary> = { fa, en };

export function isLocale(value: unknown): value is Locale {
  return value === 'fa' || value === 'en';
}

export function directionOf(locale: Locale): Direction {
  return locale === 'fa' ? 'rtl' : 'ltr';
}

export function readStoredLocale(): Locale | null {
  try {
    const value = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    // localStorage may be unavailable (private mode, blocked storage); fall back to default.
    return null;
  }
}

export function persistLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Persisting is best-effort: the locale still applies for the current session.
  }
}

export function readInitialLocale(): Locale {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLocale(fromUrl)) return fromUrl;
  } catch {
    // URL parsing can fail in unusual environments; ignore and fall through to storage.
  }
  return readStoredLocale() ?? DEFAULT_LOCALE;
}

export function applyLocale(locale: Locale): void {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = directionOf(locale);
  const { title, description } = dictionaries[locale].meta;
  document.title = title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute('content', description);
}
