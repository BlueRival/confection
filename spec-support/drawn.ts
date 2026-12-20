// The drawings that wait for the size of their container. The DOM here computes no layout, so a mock observer tells the element its size.
import { vi } from 'vitest';
import { mount, rendered } from './mount.ts';

const doNothing = (): void => undefined;

/** Puts the element on the page, tells it the size its container gives, and gives the root that holds its drawing. */
export async function drawn(tag: string, settings: object, size: [number, number] = [120, 30]): Promise<ShadowRoot> {
  let resize: ResizeObserverCallback = doNothing;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ResizeObserverCallback) {
        resize = callback;
      }
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    },
  );
  try {
    const host = await mount(`<${tag}></${tag}>`);
    Object.assign(host, settings);
    resize([{ contentRect: { width: size[0], height: size[1] } } as ResizeObserverEntry], {} as ResizeObserver);
    await rendered();
    if (host.shadowRoot === null) {
      throw new Error(`${tag} has no shadow root`);
    }
    return host.shadowRoot;
  } finally {
    vi.unstubAllGlobals();
  }
}
