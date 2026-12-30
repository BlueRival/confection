// @vitest-environment happy-dom
// Tests for the placement of a surface in the top layer of the page.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { followAnchor, placeBeside, placeOnPage, putBeside, showOnPage } from './page-popup.ts';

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

// A surface with a width of its own, as a calendar has.
const wide = (top: number, width: number): ReturnType<typeof parts> => {
  const made = parts(top, 300);
  Object.defineProperty(made.surface, 'offsetWidth', { value: width });
  return made;
};

describe('placeBeside', () => {
  it('puts the surface under the anchor at its left edge, and keeps its own width', () => {
    vi.stubGlobal('innerWidth', 1000);
    const { anchor, surface } = wide(100, 400);
    expect(placeBeside(surface, anchor, ROOM)).toBe(false);
    expect(surface.style).toMatchObject({ left: '20px', top: '144px', inlineSize: '' });
  });

  it('puts it above an anchor that has no room below, and moves it into the window at the side', () => {
    vi.stubGlobal('innerWidth', 330);
    const { anchor, surface } = wide(700, 300);
    expect(placeBeside(surface, anchor, ROOM)).toBe(true);
    expect(surface.style).toMatchObject({ left: '16px', top: '396px' });
  });
});

describe('putBeside', () => {
  it('puts the surface at the end edge of the anchor and above it, as it is told, and tells the surface how wide the anchor is', () => {
    vi.stubGlobal('innerWidth', 1000);
    const { anchor, surface } = wide(500, 200);
    putBeside(surface, anchor, { above: true, end: true, ...ROOM });
    expect(surface.style).toMatchObject({ left: '120px', top: '196px' });
    expect(surface.style.getPropertyValue('--_anchor-size')).toBe('300px');
  });

  it.each([
    { where: 'above an anchor with too little room above', top: 380, height: 500, above: true, at: '16px' },
    { where: 'under an anchor with too little room below', top: 360, height: 500, above: false, at: '284px' },
    { where: 'under an anchor that is out of the window', top: 900, height: 500, above: false, at: '944px' },
    { where: 'above an anchor, and higher than the window', top: 700, height: 790, above: true, at: '-94px' },
  ])('keeps the surface whole in the window when it can: $where', ({ top, height, above, at }) => {
    const { anchor, surface } = parts(top, height);
    putBeside(surface, anchor, { above, end: false, ...ROOM });
    expect(surface.style.top).toBe(at);
  });
});

describe('showOnPage', () => {
  it('shows the surface in the top layer, places it when the anchor moves, and hides it when it stops', () => {
    const { anchor, surface, move } = parts(100, 200);
    const [show, hide, place] = [vi.fn(), vi.fn(), vi.fn()];
    Object.assign(surface, { showPopover: show, hidePopover: hide });
    const stop = showOnPage(surface, anchor, place);
    expect([show.mock.calls.length, place.mock.calls.length]).toEqual([1, 1]);
    move(160);
    vi.advanceTimersToNextFrame();
    expect(place).toHaveBeenCalledTimes(2);
    stop();
    expect(hide).toHaveBeenCalledTimes(1);
    move(220);
    vi.advanceTimersToNextFrame();
    expect(place).toHaveBeenCalledTimes(2);
  });

  it('shows the surface again when its anchor is drawn only later, so that it lies above the dialog that opened', () => {
    const [anchor, surface] = [document.createElement('div'), document.createElement('div')];
    let box = new DOMRect(0, 0, 0, 0);
    anchor.getBoundingClientRect = () => box;
    const [show, hide] = [vi.fn(), vi.fn()];
    Object.assign(surface, { showPopover: show, hidePopover: hide });
    showOnPage(surface, anchor, vi.fn());
    box = new DOMRect(20, 100, 300, 40);
    vi.advanceTimersToNextFrame();
    expect([show.mock.calls.length, hide.mock.calls.length]).toEqual([2, 1]);
  });
});
