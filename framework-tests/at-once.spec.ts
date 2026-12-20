import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { atOnce, inTime, pagesAtOnce } from './at-once.ts';

const doNothing = (): void => undefined;

// A step that ends only when the test says so, and says when it started.
const held = (): { readonly step: () => Promise<string>; readonly started: Promise<void>; readonly end: () => void } => {
  let end = doNothing;
  let start = doNothing;
  const started = new Promise<void>((resolve) => {
    start = resolve;
  });
  const step = (): Promise<string> => {
    start();
    return new Promise<string>((resolve) => {
      end = () => resolve('done');
    });
  };
  return { step, started, end: () => end() };
};

describe('running at most a number of steps at once', () => {
  it('starts a step beyond the number only when one before it ends', async () => {
    const run = atOnce(1);
    const [first, second] = [held(), held()];
    const results = [run(first.step), run(second.step)];
    await first.started;
    let secondStarted = false;
    void second.started.then(() => {
      secondStarted = true;
    });
    await Promise.resolve();
    expect(secondStarted).toBe(false);
    first.end();
    await second.started;
    second.end();
    expect(await Promise.all(results)).toEqual(['done', 'done']);
  });

  it('runs as many steps side by side as the number allows', async () => {
    const run = atOnce(2);
    const [first, second] = [held(), held()];
    const results = [run(first.step), run(second.step)];
    await Promise.all([first.started, second.started]);
    first.end();
    second.end();
    expect(await Promise.all(results)).toEqual(['done', 'done']);
  });

  it('frees the place of a step that fails, and passes the failure on', async () => {
    const run = atOnce(1);
    await expect(run(() => Promise.reject(new Error('broken')))).rejects.toThrow('broken');
    await expect(run(() => Promise.resolve('next'))).resolves.toBe('next');
  });

  it('starts the waiting steps in the order they came', async () => {
    const run = atOnce(1);
    const order: number[] = [];
    await Promise.all(
      [1, 2, 3].map((n) =>
        run(async () => {
          order.push(n);
        }),
      ),
    );
    expect(order).toEqual([1, 2, 3]);
  });

  it('refuses a number below one', () => {
    expect(() => atOnce(0)).toThrow();
  });
});

describe('the number of pages a test file loads at once', () => {
  it('shares the processors among the files that load pages side by side', () => {
    expect(pagesAtOnce({ processors: 16, files: 6 })).toBe(2);
  });

  it('is one when there are fewer processors than files', () => {
    expect(pagesAtOnce({ processors: 4, files: 6 })).toBe(1);
  });
});

describe('the limit on the time of one page', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('ends work that runs past the limit, and names the page and the step it was in', async () => {
    const late = inTime(
      (step) => {
        step('opening');
        step('reading the modals');
        return new Promise<never>(() => undefined);
      },
      { limitMs: 1000, name: 'plain' },
    );
    const failed = expect(late).rejects.toThrow('The page plain took more than 1 s, in the step reading the modals');
    await vi.advanceTimersByTimeAsync(1000);
    await failed;
  });

  it('gives the result of work that ends in time, and leaves no timer behind', async () => {
    await expect(inTime(() => Promise.resolve('read'), { limitMs: 1000, name: 'plain' })).resolves.toBe('read');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('sets no limit when the limit is 0', async () => {
    const work = inTime(() => Promise.resolve('read'), { limitMs: 0, name: 'plain' });
    expect(vi.getTimerCount()).toBe(0);
    await expect(work).resolves.toBe('read');
  });
});
