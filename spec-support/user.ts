// What a person does to an element on the page, and what the page hears from it. Every act waits until the renders it causes are done.
import { rendered } from './mount.ts';
import type { SettingValue } from './sample.ts';

/** The root an element renders in: its shadow root, or the element itself when it has none. */
export const rootOf = (host: Element): Element | ShadowRoot => host.shadowRoot ?? host;

/** The first element that the selector finds in what the host renders. There must be one. */
export function inside<Found extends HTMLElement = HTMLElement>(host: Element, selector: string): Found {
  const found = rootOf(host).querySelector<Found>(selector);
  if (found === null) {
    throw new Error(`<${host.localName}> renders no ${selector}`);
  }
  return found;
}

/** Every element that the selector finds in what the host renders. */
export const allInside = (host: Element, selector: string): HTMLElement[] => [...rootOf(host).querySelectorAll<HTMLElement>(selector)];

/** The text of every element that the selector finds, with each run of white space as one space. */
export const textsOf = (host: Element, selector: string): string[] =>
  allInside(host, selector).map((one) => (one.textContent ?? '').replace(/\s+/g, ' ').trim());

/** Sends an event to an element, as a browser does for what a person does, and waits for the render. Gives the event. */
export async function send<Sent extends Event>(target: EventTarget, event: Sent): Promise<Sent> {
  target.dispatchEvent(event);
  await rendered();
  await rendered();
  return event;
}

const PERSON = { bubbles: true, cancelable: true, composed: true };

/** Presses keys one after the other on an element. Gives the event of the last one. */
export async function press(target: EventTarget, keys: string | readonly string[], more: KeyboardEventInit = {}): Promise<KeyboardEvent> {
  let last = new KeyboardEvent('keydown');
  for (const key of [keys].flat()) {
    last = await send(target, new KeyboardEvent('keydown', { ...PERSON, key, ...more }));
  }
  return last;
}

/** Clicks an element. */
export const click = (target: EventTarget, more: MouseEventInit = {}): Promise<MouseEvent> =>
  send(target, new MouseEvent('click', { ...PERSON, ...more }));

/** Sends a pointer or mouse event of the given name to an element. */
export const point = (target: EventTarget, name: string, more: PointerEventInit = {}): Promise<PointerEvent> =>
  send(target, new PointerEvent(name, { ...PERSON, ...more }));

/** Puts the text in a field, as typing it does. */
export function enter(field: HTMLElement, text: string): Promise<Event> {
  Reflect.set(field, 'value', text);
  return send(field, new InputEvent('input', PERSON));
}

/** Moves the focus away from an element, to another one or to nothing. */
export const leave = (from: EventTarget, to: EventTarget | null = null): Promise<FocusEvent> =>
  send(from, new FocusEvent('focusout', { ...PERSON, relatedTarget: to }));

/** Records the detail of every event of the name that reaches the element from now on. */
export function heard(host: EventTarget, name: string): SettingValue[] {
  const details: SettingValue[] = [];
  host.addEventListener(name, (event) => details.push(event instanceof CustomEvent ? event.detail : null));
  return details;
}

/** Records every `cf-open` and `cf-close` that reaches the element from now on: the detail, and `open` for which of the two it was. */
export function heardToggles(host: EventTarget): SettingValue[] {
  const toggles: SettingValue[] = [];
  for (const name of ['cf-open', 'cf-close']) {
    host.addEventListener(name, (event) => toggles.push({ ...(event instanceof CustomEvent && event.detail), open: name === 'cf-open' }));
  }
  return toggles;
}

/**
 * Sends an event from an element in a slot to the element of the component that hears it. In a browser the event passes through the slot on its way up. In the page
 * of a spec file it does not, so it is sent where it is heard, with the path it would have.
 */
export function sendThroughSlot<Sent extends Event>(from: Element, heardBy: Element, event: Sent): Promise<Sent> {
  Object.defineProperty(event, 'composedPath', { value: () => [from, heardBy] });
  return send(heardBy, event);
}

/**
 * Sends an event of an element that stands in the slot of its parent. The DOM of the specs does not send such an event through the slot, as a browser does,
 * so it goes to the slot, and its path has the element in front.
 */
export async function sendSlotted<Sent extends Event>(element: HTMLElement, event: Sent): Promise<Sent> {
  const path = event.composedPath.bind(event);
  Object.defineProperty(event, 'composedPath', { value: () => [element, ...path()] });
  const parent = element.parentElement;
  if (parent === null) {
    throw new Error(`<${element.localName}> stands in no component`);
  }
  return send(inside(parent, 'slot'), event);
}
