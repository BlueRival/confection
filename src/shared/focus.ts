// The focus rules that the overlays share: which element can take focus, and which element has it.
const FOCUSABLE =
  'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable=""], [contenteditable="true"]';

// Whether an element is drawn. An element that is not drawn takes no focus.
export const hasBox = (el: HTMLElement): boolean => !el.checkVisibility || el.checkVisibility();

// Whether an element can take focus. A custom element counts when it delegates focus to a control inside.
export const canFocus = (el: Element): el is HTMLElement => {
  if (!(el instanceof HTMLElement)) {
    return false;
  }
  if (Reflect.get(el, 'disabled') === true || el.hidden || el.inert || el.closest('[inert]')) {
    return false;
  }
  if (!hasBox(el)) {
    return false;
  }
  return el.matches(FOCUSABLE) || Boolean(el.shadowRoot?.delegatesFocus);
};

// The focused element, looking through shadow roots.
export const deepActiveElement = (): Element | null => {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
};
