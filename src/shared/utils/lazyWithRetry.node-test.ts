import assert from 'node:assert/strict';
import test from 'node:test';
import { retryDynamicImport } from './lazyWithRetry';

test('retryDynamicImport resolves when transient dynamic import errors recover', async () => {
  let calls = 0;
  const loaded = await retryDynamicImport(
    async () => {
      calls += 1;
      if (calls < 3) {
        throw new TypeError('Failed to fetch dynamically imported module');
      }
      return { ok: true };
    },
    { retries: 3, delayMs: 0 },
  );

  assert.deepEqual(loaded, { ok: true });
  assert.equal(calls, 3);
});

test('retryDynamicImport rethrows after exhausting configured retries', async () => {
  let calls = 0;
  await assert.rejects(
    retryDynamicImport(
      async () => {
        calls += 1;
        throw new TypeError('Failed to fetch dynamically imported module');
      },
      { retries: 2, delayMs: 0 },
    ),
    /Failed to fetch dynamically imported module/,
  );
  assert.equal(calls, 3);
});
