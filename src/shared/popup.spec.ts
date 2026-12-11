import { describe, expect, it } from 'vitest';
import { placePopup } from './popup';

// A popup of 200 by 300 pixels, and an anchor whose top edge is at the given distance from the top of a window that is 800 pixels tall.
const placed = (top: number): { above: boolean; end: boolean } => {
  const popup = document.createElement('div');
  Object.defineProperty(popup, 'offsetHeight', { value: 300 });
  Object.defineProperty(popup, 'offsetWidth', { value: 200 });
  const anchor = document.createElement('div');
  anchor.getBoundingClientRect = () => new DOMRect(16, top, 200, 40);
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
  Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });
  return placePopup(popup, anchor);
};

describe('placePopup', () => {
  it.each([
    { where: 'near the top of the window, with room below', top: 100, above: false },
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
    { where: 'above the window, where a person sees neither side', top: -500, above: false },
  ])('opens $where: above is $above', ({ top, above }) => {
    expect(placed(top).above).toBe(above);
  });
});
