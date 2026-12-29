// Small helpers for the page of the brand builder.
import { z } from 'zod';

type Property = string | number | boolean | object | undefined;

/** An element with its properties and its children. */
export function make(tag: string, properties: Readonly<Record<string, Property>> = {}, ...children: readonly (Node | string)[]): HTMLElement {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}

/** The one element of a page that a selector names. */
export function find<Found extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document): Found {
  const element = root.querySelector<Found>(selector);
  if (element === null) {
    throw new Error(`The page has no ${selector}.`);
  }
  return element;
}

const heldSchema = z.object({ value: z.string().catch(''), checked: z.boolean().catch(false), files: z.array(z.instanceof(File)).catch([]) });

/** What a field of the library holds: its value as text, whether a switch is on, and the files of an upload. */
export const heldBy = (field: HTMLElement): z.infer<typeof heldSchema> =>
  heldSchema.parse({ value: Reflect.get(field, 'value'), checked: Reflect.get(field, 'checked'), files: Reflect.get(field, 'files') });

/** Sets the properties that differ, so that a field that already shows them is not drawn again. */
export function setAll(element: HTMLElement, properties: Readonly<Record<string, Property>>): void {
  for (const [name, value] of Object.entries(properties)) {
    const held: Property = Reflect.get(element, name);
    if (held !== value && JSON.stringify(held) !== JSON.stringify(value)) {
      Reflect.set(element, name, value);
    }
  }
}
