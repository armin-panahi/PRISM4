import {
  createElement,
  lazy,
  useContext,
  type ComponentType,
  type LazyExoticComponent,
} from 'react';
import { LazyAttemptContext } from './lazyAttemptContext';

export interface RetryImportOptions {
  retries?: number;
  delayMs?: number;
}

const DEFAULT_RETRIES = 3;
const DEFAULT_DELAY_MS = 250;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function extractSameOriginModuleUrl(error: unknown): string | null {
  if (typeof window === 'undefined' || !(error instanceof Error)) return null;
  const match = error.message.match(/https?:\/\/[^\s'"]+/);
  if (!match) return null;
  try {
    const url = new URL(match[0]);
    if (url.origin !== window.location.origin) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function retryDynamicImport<T>(
  loader: () => Promise<T>,
  options: RetryImportOptions = {},
): Promise<T> {
  const retries = Math.max(0, options.retries ?? DEFAULT_RETRIES);
  const baseDelayMs = Math.max(0, options.delayMs ?? DEFAULT_DELAY_MS);

  let lastError: unknown;
  let retryUrl: string | null = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      if (attempt > 0 && retryUrl) {
        const nextUrl = new URL(retryUrl);
        nextUrl.searchParams.set('retry', String(attempt));
        return (await import(/* @vite-ignore */ nextUrl.toString())) as T;
      }
      return await loader();
    } catch (error) {
      lastError = error;
      if (!retryUrl) {
        retryUrl = extractSameOriginModuleUrl(error);
      }
      if (attempt < retries && baseDelayMs > 0) {
        await wait(baseDelayMs * (attempt + 1));
      }
    }
  }

  throw lastError;
}

export function lazyWithRetry<T extends ComponentType<Record<string, never>>>(
  loader: () => Promise<{ default: T }>,
  options?: RetryImportOptions,
): ComponentType {
  const cache = new Map<number, LazyExoticComponent<ComponentType>>();

  return function RetryableLazyComponent() {
    const attempt = useContext(LazyAttemptContext);
    let LazyComponent = cache.get(attempt);
    if (!LazyComponent) {
      LazyComponent = lazy(() =>
        retryDynamicImport(loader, options).then((mod) => ({
          default: mod.default as ComponentType,
        })),
      );
      cache.set(attempt, LazyComponent);
    }
    return createElement(LazyComponent);
  };
}
