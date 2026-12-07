import { whenIdle } from '@/shared/hooks/useIdle';

const queue: Array<() => void> = [];
let pumping = false;
let flushed = false;

function pump() {
  pumping = false;
  queue.shift()?.();
  schedule();
}

function schedule() {
  if (pumping || flushed || queue.length === 0) return;
  pumping = true;
  whenIdle(pump, { timeout: 700 });
}

export function enqueueDeferred(task: () => void): () => void {
  if (flushed) {
    task();
    return () => {};
  }
  queue.push(task);
  requestAnimationFrame(() => window.setTimeout(schedule, 0));
  return () => {
    const i = queue.indexOf(task);
    if (i !== -1) queue.splice(i, 1);
  };
}

export function isDeferFlushed(): boolean {
  return flushed;
}

export function flushDeferred(): void {
  flushed = true;
  queue.splice(0).forEach((task) => task());
}
