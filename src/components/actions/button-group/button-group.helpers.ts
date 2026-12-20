// A custom element button that delegates focus keeps its focusable element in its own shadow root, and tabindex on the
// host does not remove that element from the Tab order. The tabindex goes on the focusable element.
const INNER_FOCUSABLE = 'button, a[href], input, select, textarea, summary, [tabindex]';

/** The element that takes the tabindex for a button: the host itself, or the focusable element inside nested shadow roots that delegate focus. */
export const focusable = (element: Element): Element => {
  let target = element;
  for (;;) {
    const root = target.shadowRoot;
    const inner = root?.delegatesFocus ? root.querySelector(INNER_FOCUSABLE) : null;
    if (!inner) {
      return target;
    }
    target = inner;
  }
};

/** Waits until a custom element has drawn, when it can say so. Any other element is ready at once. */
export const whenReady = async (element: Element): Promise<void> => {
  const ready: unknown = Reflect.get(element, 'componentOnReady');
  if (typeof ready !== 'function') {
    return;
  }
  const done: unknown = ready.call(element);
  await done;
};

/** Whether a button takes part in the arrow key order. A button that only has aria-disabled stays in it. */
export const isEnabled = (element: HTMLElement): boolean => !element.hidden && !Reflect.get(element, 'disabled') && !element.hasAttribute('disabled');
