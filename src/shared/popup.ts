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

export const placePopup = (popup: HTMLElement, anchor: Element, align: MenuAlign = 'start', gap = GAP): PopupPlacement => {
  const box = anchor.getBoundingClientRect();
  const width = popup.offsetWidth;
  const above = opensAbove(box, popup.offsetHeight + gap);
  const fitsEnd = box.right - width >= 0;
  const end = fitsEnd && (align === 'end' || box.left + width > window.innerWidth);
  return { above, end };
};

/**
 * The side that a menu opens at, or null for a menu that is not laid out, such as on a page that is still hidden. The gap between the anchor and the menu comes
 * from the CSS, so it is measured from where the menu is drawn now: above the box it is positioned in, or below it.
 */
export const placeMenu = (menu: HTMLElement, anchor: Element, align: MenuAlign): PopupPlacement | null => {
  const parent = menu.offsetParent;
  if (!(parent instanceof HTMLElement)) {
    return null;
  }
  const gap = menu.offsetTop < 0 ? -(menu.offsetTop + menu.offsetHeight) : menu.offsetTop - parent.offsetHeight;
  return placePopup(menu, anchor, align, gap);
};
