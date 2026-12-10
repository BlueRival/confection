// The observers of a browser, made in one place. Where a page is drawn on a server there are no observers, and nothing there
// changes after the first drawing, so the observer that this gives on a server watches nothing.

const none = (): void => {};

/** A MutationObserver, or on a server one that watches nothing. */
export const mutationObserver = (callback: MutationCallback): MutationObserver =>
  typeof MutationObserver === 'undefined' ? { observe: none, disconnect: none, takeRecords: () => [] } : new MutationObserver(callback);

/** A ResizeObserver, or on a server one that watches nothing. */
export const resizeObserver = (callback: ResizeObserverCallback): ResizeObserver =>
  typeof ResizeObserver === 'undefined' ? { observe: none, unobserve: none, disconnect: none } : new ResizeObserver(callback);

/** What a component uses of an IntersectionObserver. */
export type IntersectionWatch = Pick<IntersectionObserver, 'observe' | 'unobserve' | 'disconnect'>;

/** An IntersectionObserver, or on a server one that watches nothing. */
export const intersectionObserver = (callback: IntersectionObserverCallback, options?: IntersectionObserverInit): IntersectionWatch =>
  typeof IntersectionObserver === 'undefined' ? { observe: none, unobserve: none, disconnect: none } : new IntersectionObserver(callback, options);
