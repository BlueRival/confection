// Decides where a floating surface opens: below its anchor, or above when there is no room below and more room above,
// and aligned to the edge of the anchor that the caller asks for, or to the other edge when the surface would run past a side of the window.
// The surface is absolutely positioned inside a relatively positioned wrapper that the CSS styles.
import type { MenuAlign } from './setting-types';

const GAP = 8;

export interface PopupPlacement {
  above: boolean;
  end: boolean;
}

/** Whether any part of the box is in the window. An anchor outside the window has no side a person sees, so a surface keeps its usual side there. */
export const inWindow = (box: DOMRect): boolean => box.bottom > 0 && box.top < window.innerHeight;

/** Whether a surface that needs this height opens above its anchor: the anchor is in the window, there is no room for the surface below, and there is more room above. */
export const opensAbove = (box: DOMRect, needed: number): boolean => {
  const below = window.innerHeight - box.bottom;
  return inWindow(box) && needed > below && box.top > below;
};

/** The left edge of a surface that is as near as it can be to the wanted one while the surface stays in the window, with the given room kept at each side. */
export const leftInWindow = (wanted: number, width: number, edge: number): number =>
  Math.min(Math.max(wanted, edge), Math.max(edge, window.innerWidth - edge - width));

/**
 * The top edge of a surface that is as near as it can be to the wanted one while the surface stays in the window, with the given room kept above and under
 * it. A surface that is higher than the window stays where it was wanted: the page scrolls to the rest of it.
 */
export const topInWindow = (wanted: number, height: number, edge: number): number => {
  const last = window.innerHeight - edge - height;
  return last < edge ? wanted : Math.min(Math.max(wanted, edge), last);
};

export const placePopup = (popup: HTMLElement, anchor: Element, align: MenuAlign = 'start', gap = GAP): PopupPlacement => {
  const box = anchor.getBoundingClientRect();
  const width = popup.offsetWidth;
  const above = opensAbove(box, popup.offsetHeight + gap);
  const fitsEnd = box.right - width >= 0;
  const end = fitsEnd && (align === 'end' || box.left + width > window.innerWidth);
  return { above, end };
};
