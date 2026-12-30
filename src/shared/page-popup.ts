// Places a surface that the browser draws in the top layer of the page (a popover) at its anchor. A surface in the top layer is cut off by nothing: not by
// a dialog, and not by a part of the page that scrolls. It has its place on the page, so the browser itself moves it with the anchor when the page scrolls.
// Its place changes only when the anchor scrolls inside a part of the page, or what is above it grows.
import { inWindow, leftInWindow, opensAbove, topInWindow } from './popup';
import type { PopupPlacement } from './popup';

/** The room around the surface, in pixels: between the anchor and the surface, and between the surface and the edge of the window. */
export interface PageRoom {
  readonly gap: number;
  readonly edge: number;
}

// Converts a computed length in px or rem to px.
const toPixels = (text: string): number => {
  const value = Number.parseFloat(text) || 0;
  return text.trim().endsWith('rem') ? value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};

/** The room that the styles of an element state in `--_gap` and `--_edge`. */
export const pageRoomOf = (styled: Element): PageRoom => {
  const style = getComputedStyle(styled);
  return { gap: toPixels(style.getPropertyValue('--_gap')), edge: toPixels(style.getPropertyValue('--_edge')) };
};

/**
 * Puts the surface under the anchor, as wide as the anchor and at its left edge, or above it when there is no room under it and more room above. The
 * surface gets no more height than the room it has. Returns whether it stands above the anchor.
 */
export function placeOnPage(surface: HTMLElement, anchor: Element, { gap, edge }: PageRoom): boolean {
  const box = anchor.getBoundingClientRect();
  Object.assign(surface.style, { inlineSize: `${box.width}px`, maxBlockSize: '' });
  const height = surface.offsetHeight;
  const below = window.innerHeight - box.bottom - gap - edge;
  const above = box.top - gap - edge;
  const up = opensAbove(box, height + gap + edge);
  // An anchor outside the window has no room to measure, so its surface keeps its full height.
  const room = inWindow(box) ? Math.max(up ? above : below, 0) : height;
  surface.style.maxBlockSize = `${room}px`;
  const top = up ? box.top - gap - Math.min(height, room) : box.bottom + gap;
  Object.assign(surface.style, { left: `${box.left + window.scrollX}px`, top: `${top + window.scrollY}px` });
  return up;
}

/**
 * Puts a surface that has a width of its own, such as a calendar, under the anchor at the edge where the anchor starts, or above it when there is no room
 * under it and more room above. A surface that would run past a side of the window moves into it. Returns whether it stands above the anchor.
 */
export function placeBeside(surface: HTMLElement, anchor: Element, room: PageRoom): boolean {
  const up = opensAbove(anchor.getBoundingClientRect(), surface.offsetHeight + room.gap + room.edge);
  putBeside(surface, anchor, { above: up, end: false, ...room });
  return up;
}

/**
 * Puts a surface that has a width of its own at the side of the anchor that was decided for it: above or under it, and at the edge where the anchor
 * starts or where it ends. A surface that would run past an edge of the window moves into it, over the anchor if it must. The surface learns the width of the anchor in
 * `--_anchor-size`, for styles that make it at least that wide.
 */
export function putBeside(surface: HTMLElement, anchor: Element, { above, end, gap, edge }: PopupPlacement & PageRoom): void {
  const box = anchor.getBoundingClientRect();
  surface.style.setProperty('--_anchor-size', `${box.width}px`);
  const [width, height] = [surface.offsetWidth, surface.offsetHeight];
  const atLeft = end === (getComputedStyle(anchor).direction === 'rtl');
  const left = leftInWindow(atLeft ? box.left : box.right - width, width, edge);
  const beside = above ? box.top - gap - height : box.bottom + gap;
  const top = inWindow(box) ? topInWindow(beside, height, edge) : beside;
  Object.assign(surface.style, { left: `${left + window.scrollX}px`, top: `${top + window.scrollY}px` });
}

/**
 * Calls `place` when the window changes size, and in the frame after anything scrolls: a scroll may come after the page above the anchor grew, so the
 * surface takes its place again before it is painted. Returns the function that stops it.
 */
export function followPage(place: () => void): () => void {
  const afterScroll = (): void => {
    requestAnimationFrame(place);
  };
  window.addEventListener('resize', place);
  window.addEventListener('scroll', afterScroll, true);
  return () => {
    window.removeEventListener('resize', place);
    window.removeEventListener('scroll', afterScroll, true);
  };
}

/** Where an anchor is and how much room the window has, as one text: two of them differ as soon as the surface has to take its place again. */
const placeOf = (anchor: Element): string => {
  const { left, top, width, height } = anchor.getBoundingClientRect();
  return [left, top, width, height, window.innerWidth, window.innerHeight].join(' ');
};

/** Whether the element is drawn: one inside a closed dialog, or inside any part that is not shown, has no size. */
export const isDrawn = (element: Element): boolean => {
  const box = element.getBoundingClientRect();
  return box.width > 0 && box.height > 0;
};

/**
 * Calls `place` in every frame in which the anchor is in another place of the window than in the frame before, or the window has another size. The
 * browser has no event for a move: an anchor moves when a part of the page scrolls, when what is above it grows, and while a dialog around it opens with
 * a motion. One measure in a frame costs little, and the watch runs only while a surface is open. Returns the function that stops it.
 */
export function followAnchor(anchor: Element, place: () => void): () => void {
  let last = placeOf(anchor);
  let frame = 0;
  const look = (): void => {
    const now = placeOf(anchor);
    if (now !== last) {
      last = now;
      place();
    }
    frame = requestAnimationFrame(look);
  };
  frame = requestAnimationFrame(look);
  return () => cancelAnimationFrame(frame);
}

/**
 * Shows a surface in the top layer and calls `place` now and whenever its anchor moves. An anchor that was not drawn and now is, sits in a dialog that
 * just opened: the dialog lies above everything that was open before it, so the surface is shown again, which puts it above the dialog. Returns the
 * function that hides the surface and stops the watch.
 */
export function showOnPage(surface: HTMLElement, anchor: Element, place: () => void): () => void {
  surface.showPopover?.();
  let drawn = isDrawn(anchor);
  const stop = followAnchor(anchor, () => {
    const now = isDrawn(anchor);
    if (now && !drawn) {
      surface.hidePopover?.();
      surface.showPopover?.();
    }
    drawn = now;
    place();
  });
  place();
  return () => {
    stop();
    surface.hidePopover?.();
  };
}

/** What a picker gives to open its popup: its shadow root, the selector of the anchor in it, and what it does with the side the popup stands at. */
export interface BesideField {
  readonly root: ShadowRoot | null;
  readonly anchor: string;
  readonly onPlace: (above: boolean) => void;
}

/**
 * Opens the popup of a picker (the element `#popup` of its shadow root) in the top layer beside its field. The room comes from `--_gap` and `--_edge` of
 * the popup. Returns the function that closes it, or nothing when the parts are not drawn.
 */
export function openBeside({ root, anchor, onPlace }: BesideField): (() => void) | undefined {
  const [surface, field] = [root?.querySelector<HTMLElement>('#popup'), root?.querySelector(anchor)];
  if (!surface || !field) {
    return undefined;
  }
  return showOnPage(surface, field, () => onPlace(placeBeside(surface, field, pageRoomOf(surface))));
}
