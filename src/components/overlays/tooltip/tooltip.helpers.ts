// Helpers of the tooltip: which element carries the description.
const FOCUSABLE = 'button, a[href], input, select, textarea, summary, [tabindex]';

// The element that carries the description. A custom element that delegates focus, such as cf-button, holds the
// focusable element in its own shadow root, and that element is the one that carries it.
export const resolveTarget = (element: Element | null): Element | null => {
  let target = element;
  for (;;) {
    const root = target?.shadowRoot;
    const inner = root?.delegatesFocus ? root.querySelector(FOCUSABLE) : null;
    if (!inner) {
      return target;
    }
    target = inner;
  }
};
