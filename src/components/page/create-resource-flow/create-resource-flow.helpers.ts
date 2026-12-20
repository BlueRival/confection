// The address of the list level in the breadcrumb of the page form. A press on it is a cancel, not a page change.
export const LIST_HREF = '#list';

// The input types in which Enter submits a form, as in a native form.
const TEXT_LIKE = new Set(['text', 'search', 'email', 'tel', 'url', 'password', 'number', 'date', 'datetime-local', 'month', 'time', 'week']);

// True when the key event is an Enter in a text field, which submits the form.
export const submitsOnEnter = (event: KeyboardEvent): boolean => {
  if (event.key !== 'Enter' || event.defaultPrevented || event.isComposing) {
    return false;
  }
  const target = event.composedPath()[0];
  return target instanceof HTMLInputElement && TEXT_LIKE.has(target.type);
};

// The link of the breadcrumb that the event came from, when it is the list level.
export const isListLink = (event: Event): boolean => {
  const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
  return link?.getAttribute('href') === LIST_HREF;
};

// Calls a method of a library element, such as `show`, when the element has it.
export const callMethod = (element: Element | null | undefined, name: string): void => {
  const method: unknown = element ? Reflect.get(element, name) : undefined;
  if (element && typeof method === 'function') {
    void method.call(element);
  }
};
