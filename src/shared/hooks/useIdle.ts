export function whenIdle(
  task: () => void,
  { timeout = 1500, delay = 0 }: { timeout?: number; delay?: number } = {},
): () => void {
  let idleId = 0;
  let timerId = 0;
  const run = () => {
    if (typeof window.requestIdleCallback === 'function')
      idleId = window.requestIdleCallback(task, { timeout });
    else timerId = window.setTimeout(task, 60);
  };
  if (delay > 0) timerId = window.setTimeout(run, delay);
  else run();
  return () => {
    window.clearTimeout(timerId);
    if (idleId && typeof window.cancelIdleCallback === 'function')
      window.cancelIdleCallback(idleId);
  };
}
