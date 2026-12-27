// What a link past the header and the menu does. A fragment link reaches no region inside a shadow root, and a jump alone leaves the focus behind in some
// browsers, so the link moves the focus itself.

/** Moves the focus and the view to a region, in place of the jump of the link. With no region the link does what its address says. */
export const skipTo = (event: Event, region: HTMLElement | null | undefined): void => {
  if (!region) {
    return;
  }
  event.preventDefault();
  // A region such as `main` takes no focus of its own.
  if (region.tabIndex < 0 && !region.hasAttribute('tabindex')) {
    region.setAttribute('tabindex', '-1');
  }
  region.focus();
  region.scrollIntoView({ block: 'start' });
};

/** The region that a link past the menu goes to: the element that its address names, or the main content of the page. */
export const regionOf = (href: string): HTMLElement | null => {
  if (href === '') {
    return document.querySelector<HTMLElement>('main, [role="main"]');
  }
  return href.startsWith('#') ? document.getElementById(decodeURIComponent(href.slice(1))) : null;
};
