// The control of a setting in the browser of the library: what a person changes it with, by the type of the setting. Decided here, without a file.
import type { Component, Property } from '../../boundaries/library-description.ts';

/** What Storybook shows for a setting. A setting that is a function has no control. */
export interface Control {
  readonly control: 'boolean' | 'number' | 'text' | 'select' | 'object' | false;
  readonly options?: readonly string[];
}

/** What the type of a setting may name: the icons of the library, and the types of its component. */
export interface Known {
  readonly icons: readonly string[];
  readonly types: Component['types'];
}

// A type that is a list of texts in quotes, and nothing else.
const TEXTS = /^'[^']*'(?: \| '[^']*')*$/;
const textsIn = (type: string): readonly string[] => [...type.matchAll(/'([^']*)'/g)].map(([, text = '']) => text);

const FUNCTION = /^(?:export type \w+ = )?\([^)]*\) =>/;
const isFunction = (type: string, types: Component['types']): boolean =>
  FUNCTION.test(type) || types.some(({ name, declaration }) => type.split(' | ').includes(name) && FUNCTION.test(declaration));

function optionsOf({ type, values }: Property, icons: readonly string[]): readonly string[] | undefined {
  if (/\bIconName\b/.test(type)) {
    return ['', ...icons];
  }
  return values ?? (TEXTS.test(type) ? textsIn(type) : undefined);
}

const PLAIN: Readonly<Record<string, Control>> = { boolean: { control: 'boolean' }, number: { control: 'number' }, string: { control: 'text' } };

/** The control of a setting. */
export function controlOf(property: Property, { icons, types }: Known): Control {
  const options = optionsOf(property, icons);
  if (options !== undefined) {
    return { control: 'select', options };
  }
  const plain = PLAIN[property.type.replace(' | null', '')];
  if (plain !== undefined) {
    return plain;
  }
  if (isFunction(property.type, types)) {
    return { control: false };
  }
  // A setting with an attribute that is not one of the plain types is read from a text.
  return { control: property.attribute === undefined || property.type.endsWith('[]') ? 'object' : 'text' };
}
