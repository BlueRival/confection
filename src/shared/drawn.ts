import { Build } from '@stencil/core';

// The start of every tag of the library. The build gives this name another prefix when the config has one.
const PREFIX = 'cf-element'.replace('element', '');

// The class that a component sets on itself when it has drawn itself for the first time.
const DRAWN = 'hydrated';

// On a server nothing waits: there is nothing to focus or measure, and the page may be finished before a component asks.
const isWaiting = (element: Element): boolean =>
  Build.isBrowser &&
  element.isConnected &&
  element.localName.startsWith(PREFIX) &&
  customElements.get(element.localName) !== undefined &&
  !element.classList.contains(DRAWN);

/**
 * Waits until an element of the library has drawn itself. A component that has just been created has no control to focus or measure until it has.
 * Any other element is drawn already, and so is one that is not on the page or that nothing has registered: it would never draw.
 */
export const whenDrawn = (element: Element): Promise<void> => {
  if (!isWaiting(element)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!isWaiting(element)) {
        observer.disconnect();
        resolve();
      }
    });
    observer.observe(element, { attributes: true, attributeFilter: ['class'] });
  });
};

// The name of the event that a form control of the library sends from itself each time it has drawn itself. A value or a list of options that the
// page sets by code sends no `input` or `change`, so an element that shows what a control holds, such as a filter bar, listens to this as well.
export const FIELD_DRAWN = 'cf-field-drawn';

// The name of the event that a table of the library sends from itself each time it has drawn its rows, so a filter bar knows when there are others to filter.
export const ROWS_DRAWN = 'cf-rows-drawn';
