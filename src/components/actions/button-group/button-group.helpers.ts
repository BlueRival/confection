import type { ButtonChoice } from '../../../shared/setting-types';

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

/** The keys that go to the next and to the button before in a choice, which takes the arrows of both directions, for the direction of the page. */
export const keysOf = (isRtl: boolean): { readonly forward: readonly string[]; readonly back: readonly string[] } => {
  const [right, left] = isRtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];
  return { forward: [right, 'ArrowDown'], back: [left, 'ArrowUp'] };
};
