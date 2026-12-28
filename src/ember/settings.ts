// The settings of an Ember component on its element: each argument is a property, so a list or a function arrives as it is, and an argument such as
// `onCfClose` hears the event cf-close.

type Setting = string | number | boolean | object | null | undefined;

/** What Ember keeps for one component on the page. */
export interface Applied {
  readonly args: Readonly<Record<string, Setting>>;
  /** What the element was given, by the name of the argument. */
  readonly given: Map<string, Setting>;
}

const HANDLER = /^on[A-Z]/u;
const eventOf = (name: string): string =>
  name
    .slice(2)
    .replace(/([a-z0-9])([A-Z])/gu, '$1-$2')
    .toLowerCase();
const isListener = (value: Setting): value is EventListener => typeof value === 'function';

function hear(element: HTMLElement, name: string, { before, now }: { readonly before: Setting; readonly now: Setting }): void {
  const event = eventOf(name);
  if (isListener(before)) {
    element.removeEventListener(event, before);
  }
  if (isListener(now)) {
    element.addEventListener(event, now);
  }
}

/** Gives the element each argument that changed. An argument that never had a value is left out, so the default of the component stays. */
export function applySettings(element: HTMLElement, { args, given }: Applied): void {
  for (const [name, now] of Object.entries(args)) {
    const before = given.get(name);
    if (now === before) {
      continue;
    }
    if (HANDLER.test(name)) {
      hear(element, name, { before, now });
    } else {
      Reflect.set(element, name, now);
    }
    given.set(name, now);
  }
}
