// What a handler reads from the element behind an event. The type of `event.target` is any target, so each reader here checks what it got.
import type { FieldValue } from './printable';

const held = (event: Event, setting: string): FieldValue => (event.target === null ? undefined : Reflect.get(event.target, setting));

/** The target of the event, which is one of the given kind. Throws when it is another. */
export function targetOf<Kind extends EventTarget>(event: Event, kind: new () => Kind): Kind {
  const { target, type } = event;
  if (target instanceof kind) {
    return target;
  }
  throw new TypeError(`The event ${type} did not come from a ${kind.name}.`);
}

/** The value, or the name, of the field the event came from: a native field, or an element of this library that has the setting. */
export function fieldText(event: Event, setting: 'value' | 'name' = 'value'): string {
  const text = held(event, setting);
  if (typeof text === 'string') {
    return text;
  }
  throw new TypeError(`The event ${event.type} came from an element without the text ${setting}.`);
}

/** Whether the field the event came from is checked: a native checkbox, or an element of this library that has the setting. */
export function fieldChecked(event: Event): boolean {
  const checked = held(event, 'checked');
  if (typeof checked === 'boolean') {
    return checked;
  }
  throw new TypeError(`The event ${event.type} did not come from a checkbox.`);
}

/** The value that an element of this library holds now: a text, or a list of texts. It is empty for one that holds none. */
export function fieldValue(element: Element): string | readonly string[] {
  const value: FieldValue = Reflect.get(element, 'value');
  if (Array.isArray(value)) {
    return value.map(String);
  }
  return typeof value === 'string' ? value : '';
}
