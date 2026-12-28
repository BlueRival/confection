// What the lightbox works out about its items and its zoom, without drawing anything.

/** The steps of the zoom. 1 shows the whole picture. */
export const ZOOMS = [1, 1.5, 2, 3, 4] as const;

/** The step after (1) or before (-1) the one that shows. It stays at the first and the last step. */
export const zoomFrom = (zoom: number, by: 1 | -1): number => {
  const place = ZOOMS.findIndex((step) => step === zoom);
  return ZOOMS[Math.min(Math.max(place + by, 0), ZOOMS.length - 1)] ?? 1;
};

/** Where a scroll position goes when what scrolls becomes `times` as large, so that the middle of the view stays in the middle. */
export const keepMiddle = (scrolled: number, view: number, times: number): number => (scrolled + view / 2) * times - view / 2;

/** Whether an item is a picture: the lightbox enlarges it, and a swipe on it goes to the next item. */
export const isPicture = (item: Element | undefined): boolean => item?.matches('img, svg') ?? false;

/** What an item is called for a screen reader: its text alternative, its name, or its caption. */
export const nameOf = (item: Element | undefined): string =>
  ['alt', 'aria-label', 'data-caption', 'title', 'label'].map((name) => item?.getAttribute(name)).find(Boolean) ?? '';

/** Stops what plays in an item that is no longer shown. A frame of another site cannot be told to stop, so it loads again. */
export function quiet(item: Element | undefined): void {
  if (!item) {
    return;
  }
  for (const one of [item, ...item.querySelectorAll('video, audio, iframe')]) {
    if (one instanceof HTMLMediaElement) {
      one.pause();
    } else if (one instanceof HTMLIFrameElement && one.hasAttribute('src')) {
      one.setAttribute('src', one.getAttribute('src') ?? '');
    }
  }
}

/** The way a finger went: 1 to the left, -1 to the right, 0 when it was short or went up or down. */
export const swipeOf = (across: number, down: number): 1 | -1 | 0 => {
  if (Math.abs(across) < 48 || Math.abs(across) < 2 * Math.abs(down)) {
    return 0;
  }
  return across < 0 ? 1 : -1;
};

/** The element that was pressed, or one around it, that the selector finds. */
export const pressedOf = (event: Event, selector: string): HTMLElement | undefined =>
  event.composedPath().find((node): node is HTMLElement => node instanceof HTMLElement && node.matches(selector));

/** The position of an element, counted from 1, among those of the same page or component that the selector finds. */
export function placeOf(element: HTMLElement, selector: string): number {
  const root = element.getRootNode();
  const all = root instanceof ShadowRoot ? root.querySelectorAll(selector) : document.querySelectorAll(selector);
  return [...all].indexOf(element) + 1;
}
