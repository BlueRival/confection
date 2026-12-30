// @vitest-environment happy-dom
// Tests for the placement of a surface in the top layer of the page.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { followAnchor, placeOnPage } from './page-popup.ts';

const ROOM = { gap: 4, edge: 16 };

// An anchor at a place of a window that is 800 high, and a surface with a height of its own.
const parts = (top: number, height: number): { anchor: HTMLElement; surface: HTMLElement; move: (to: number) => void } => {
  const [anchor, surface] = [document.createElement('div'), document.createElement('div')];
  let at = top;
  anchor.getBoundingClientRect = () => new DOMRect(20, at, 300, 40);
  Object.defineProperty(surface, 'offsetHeight', { value: height });
  return { anchor, surface, move: (to) => (at = to) };
};

beforeEach(() => {
  vi.stubGlobal('innerHeight', 800);
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('placeOnPage', () => {
  it('puts the surface under the anchor, as wide as the anchor, with the room below as its limit', () => {
    const { anchor, surface } = parts(100, 200);
    expect(placeOnPage(surface, anchor, ROOM)).toBe(false);
    expect(surface.style).toMatchObject({ inlineSize: '300px', left: '20px', top: '144px', maxBlockSize: '640px' });
  });

  it('puts it above an anchor that has no room below and more above, with its end at the anchor', () => {
    const { anchor, surface } = parts(700, 200);
    expect(placeOnPage(surface, anchor, ROOM)).toBe(true);
    expect(surface.style).toMatchObject({ top: '496px', maxBlockSize: '680px' });
  });

  it('keeps the full height at an anchor outside the window, below it', () => {
    const { anchor, surface } = parts(5000, 200);
    expect(placeOnPage(surface, anchor, ROOM)).toBe(false);
    expect(surface.style).toMatchObject({ top: '5044px', maxBlockSize: '200px' });
  });
});

describe('followAnchor', () => {
  it('places again in the frame after the anchor moved or the window changed, and not while both stay', () => {
    const { anchor, move } = parts(100, 200);
    const place = vi.fn();
    const stop = followAnchor(anchor, place);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();
    expect(place).not.toHaveBeenCalled();
    move(130);
    vi.advanceTimersToNextFrame();
    expect(place).toHaveBeenCalledTimes(1);
    vi.stubGlobal('innerHeight', 600);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();
    expect(place).toHaveBeenCalledTimes(2);
    stop();
    move(160);
    vi.advanceTimersToNextFrame();
    expect(place).toHaveBeenCalledTimes(2);
  });
});
