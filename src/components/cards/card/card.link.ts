// A card that is one link: the link in its heading covers the card. What has a click of its own, such as a button in the footer, lies above that link.

const CONTROL =
  'a, button, input, select, textarea, label, summary, option, audio[controls], video[controls], [contenteditable=""], [contenteditable="true"], [tabindex], [role="button"]';

// A component counts as a control where it could be one: what is inside it is known only at the click.
const mayBeControl = (one: Element): boolean => one.matches(CONTROL) || one.localName.includes('-');

/** Whether the content of a region of the card holds a control, so that the region has to lie above the link. */
export const holdsControl = (host: Element, slot: string): boolean =>
  [...host.children]
    .filter((child) => child.slot === slot)
    .some((child) => mayBeControl(child) || [...child.querySelectorAll('*')].some(mayBeControl));

/** Whether the click met a control on its way up to the card. */
const hitControl = (event: Event): boolean => {
  const path = event.composedPath();
  const inCard = path.slice(
    0,
    path.findIndex((one) => one === event.currentTarget),
  );
  return inCard.some((one) => one instanceof Element && one.matches(CONTROL));
};

const selectsText = (): boolean => (window.getSelection?.()?.toString() ?? '') !== '';

/**
 * Hands a click on the text beside a control to the link of the card, with the keys that open a new tab or window. A click on a control, a click that the
 * page handled, and the end of a text selection stay what they are.
 */
export const passToLink = (event: MouseEvent, link: HTMLElement | null | undefined): void => {
  if (!link || event.defaultPrevented || hitControl(event) || selectsText()) {
    return;
  }
  // The page hears one click, on the link.
  event.stopPropagation();
  const { ctrlKey, metaKey, shiftKey, altKey } = event;
  link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, ctrlKey, metaKey, shiftKey, altKey }));
};
