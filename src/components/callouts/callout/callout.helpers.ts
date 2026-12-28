// The types of callout: those of the library, and those an application defines with defineCallout.
//
// The types of an application live in one table of the page, not in a value the application holds: a callout is made by the browser from its tag, and
// has no other way to reach them. The table is shared by every copy of the library on the page, such as two parts of an application built apart.
import type { CalloutColor, CalloutType, CalloutTypeName } from './callout.types';

const LIBRARY: Readonly<Record<CalloutTypeName, CalloutType>> = {
  info: { color: 'info', icon: 'info' },
  success: { color: 'success', icon: 'success' },
  warning: { color: 'warning', icon: 'warning' },
  error: { color: 'error', icon: 'error' },
  neutral: { color: 'neutral', icon: 'info' },
  brand: { color: 'brand', icon: 'info' },
  restricted: { color: 'neutral', icon: 'lock', heading: 'restricted' },
  insight: { color: 'brand', icon: 'lightbulb', heading: 'keyFinding' },
};
const COLORS: ReadonlySet<CalloutColor> = new Set<CalloutColor>(['info', 'success', 'warning', 'error', 'neutral', 'brand', 1, 2, 3, 4, 5, 6, 7, 8]);
const NAME = /^[a-z][a-z0-9-]*$/;

// The table of the page: the types by their names, and how each callout that is shown is drawn again.
interface Page {
  readonly types: Map<string, CalloutType>;
  readonly redraws: Set<() => void>;
}
const PAGE = Symbol.for('confection.callouts');
const held: Page | undefined = Reflect.get(globalThis, PAGE);
const page: Page = held ?? { types: new Map(Object.entries(LIBRARY)), redraws: new Set() };
Reflect.set(globalThis, PAGE, page);

/** The type of a name. A name that nobody defined has the look of info. */
export const typeOf = (name: string): CalloutType => page.types.get(name) ?? LIBRARY.info;

/** Whether a color is one that a callout has. An attribute gives a number as text. */
export const colorOf = (color: string | number): CalloutColor | undefined => [...COLORS].find((one) => String(one) === String(color));

/** Calls back each time a type is defined, until the function it returns is called. */
export function watchTypes(redraw: () => void): () => void {
  page.redraws.add(redraw);
  return () => {
    page.redraws.delete(redraw);
  };
}

/**
 * Defines a type of callout, for every callout on the page with that name as its `variant`. A type that is there already keeps what the call leaves
 * out, so the types of the library can be changed too. The callouts on the page are drawn again.
 */
export function defineCallout(name: string, type: CalloutType): void {
  if (!NAME.test(name)) {
    throw new TypeError(`"${name}" is not a name for a type of callout: use small letters, digits and hyphens`);
  }
  if (type.color !== undefined && !COLORS.has(type.color)) {
    throw new TypeError(`"${type.color}" is not a color of a callout: use ${[...COLORS].join(', ')}`);
  }
  page.types.set(name, { color: 'neutral', icon: 'info', ...page.types.get(name), ...type });
  for (const redraw of page.redraws) {
    redraw();
  }
}
