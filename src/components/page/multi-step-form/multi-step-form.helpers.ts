// Input types that do not submit the form when the reader presses Enter.
const NO_ENTER = new Set(['button', 'checkbox', 'radio', 'file', 'reset', 'submit', 'image']);

// True when the key event comes from a single-line field, so Enter in it submits the form.
export const submitsOnEnter = (event: KeyboardEvent): boolean => {
  if (event.key !== 'Enter' || event.defaultPrevented || event.isComposing) {
    return false;
  }
  const origin = event.composedPath()[0];
  return origin instanceof HTMLInputElement && !NO_ENTER.has(origin.type);
};

// The name of the field that a Change link of the review page names, as a text.
export const changedName = (event: Event): string => {
  const detail: unknown = event instanceof CustomEvent ? event.detail : undefined;
  const name: unknown = typeof detail === 'object' && detail !== null ? Reflect.get(detail, 'name') : undefined;
  return String(name);
};

// Calls a method of a library element, such as `focusHeading`, when the element has it.
export const callMethod = (element: Element | null | undefined, name: string): void => {
  const method: unknown = element ? Reflect.get(element, name) : undefined;
  if (element && typeof method === 'function') {
    void method.call(element);
  }
};

export const focusIn = (element: Element | null | undefined): void => {
  if (element instanceof HTMLElement) {
    element.focus();
  }
};
