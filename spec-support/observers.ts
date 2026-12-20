// The page of a spec file computes no layout, so its ResizeObserver never reports a size. This mock reports when the test says that a size changed.
import { vi } from 'vitest';
import { rendered } from './mount.ts';

/**
 * Puts a mock in the place of ResizeObserver, for every component that is mounted after it. Gives the call that tells each observer that a size changed, with the
 * new width where the component reads it from the report. `vi.unstubAllGlobals` takes the mock away.
 */
export function mockResizes(): (width?: number) => Promise<void> {
  const callbacks = new Set<ResizeObserverCallback>();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      readonly callback: ResizeObserverCallback;
      constructor(callback: ResizeObserverCallback) {
        this.callback = callback;
      }
      observe(): void {
        callbacks.add(this.callback);
      }
      unobserve(): void {}
      disconnect(): void {
        callbacks.delete(this.callback);
      }
    },
  );
  return async (width = 0) => {
    for (const callback of callbacks) {
      callback([{ contentRect: { width } } as ResizeObserverEntry], {} as ResizeObserver);
    }
    await rendered();
    await rendered();
  };
}
