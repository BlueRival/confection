import type { ButtonChoice } from '../../../shared/setting-types';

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
  const ready = Reflect.get(element, 'componentOnReady');
  if (typeof ready !== 'function') {
    return;
  }
  await ready.call(element);
};

/** Whether a button takes part in the arrow key order. A button that only has aria-disabled stays in it. */
export const isEnabled = (element: HTMLElement): boolean => !element.hidden && !Reflect.get(element, 'disabled') && !element.hasAttribute('disabled');

/** The value of a button as a choice: its `value`, or its label. */
export const valueOf = (button: Element): string => {
  const given: string | undefined = Reflect.get(button, 'value') || Reflect.get(button, 'label');
  return given ?? (button.textContent ?? '').trim();
};

/** Tells a button its state in the group, or that it has none. A state that is the same again draws nothing. */
export const tellChoice = (button: Element, choice: ButtonChoice | undefined): void => {
  const before: ButtonChoice | undefined = Reflect.get(button, 'choice');
  if (JSON.stringify(before) !== JSON.stringify(choice)) {
    Reflect.set(button, 'choice', choice);
  }
};

/** The chosen values after one of them is turned on or off, in the order of the buttons. */
export const flipped = (values: readonly string[], value: string, order: readonly string[]): string[] =>
  order.filter((one) => values.includes(one) !== (one === value));

/** What a form gets: the chosen value, or each of them under the same name, as a group of checkboxes sends them. */
export const formValueOf = (name: string | undefined, values: readonly string[]): FormData | null => {
  if (!name) {
    return null;
  }
  const data = new FormData();
  for (const value of values) {
    data.append(name, value);
  }
  return data;
};

/** The keys that go to the next and to the button before, for the direction of the buttons and of the page. A choice takes the arrows of both directions. */
export const keysOf = (
  isVertical: boolean,
  isRtl: boolean,
  isChoice: boolean,
): { readonly forward: readonly string[]; readonly back: readonly string[] } => {
  const [right, left] = isRtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];
  if (isChoice) {
    return { forward: [right, 'ArrowDown'], back: [left, 'ArrowUp'] };
  }
  return isVertical ? { forward: ['ArrowDown'], back: ['ArrowUp'] } : { forward: [right], back: [left] };
};
