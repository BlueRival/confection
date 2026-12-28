// The element that takes the focus for a control, for a group that is one stop of the Tab key: a toolbar, or a choice between buttons.

// A component keeps its focusable element in its own shadow root, and tabindex on the host does not remove that element from the Tab order. The tabindex goes on
// the focusable element.
const INNER_FOCUSABLE = 'button, a[href], input, select, textarea, summary, [tabindex]';

/** The element that takes the tabindex for a control: the control itself, or the first focusable element inside its nested shadow roots. */
export const focusable = (element: HTMLElement): HTMLElement => {
  let target = element;
  for (;;) {
    const inner = target.shadowRoot?.querySelector<HTMLElement>(INNER_FOCUSABLE);
    if (!inner) {
      return target;
    }
    target = inner;
  }
};

/** Whether a control takes part in the arrow key order. A control that only has aria-disabled stays in it. */
export const isEnabled = (element: HTMLElement): boolean => !element.hidden && !Reflect.get(element, 'disabled') && !element.hasAttribute('disabled');
