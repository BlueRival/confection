// What a sample says, ready to be written as code of any kind: its tags and texts, and for each component the settings it is given, each with the
// setting that the library describes. A setting in the HTML of a sample is an attribute, which is a text, so it becomes a value of its type here.
import type { Component, Property } from '../boundaries/library-description.ts';
import type { Sample, SampleValue } from '../../spec-support/sample.ts';
import { readMarkup } from './markup.ts';
import type { Attribute, OpenTag, Token } from './markup.ts';

/** The attribute that names a component inside a sample, so that the sample can give it settings. It is no part of the code. */
export const INNER = 'data-inner';

export interface Setting {
  readonly property: Property;
  readonly value: SampleValue;
}
/** A component in a sample. Its attributes are those that are no setting of it. */
export interface ComponentTag extends OpenTag {
  readonly settings: readonly Setting[];
}
export type SampleToken = Token | ComponentTag;
export type Components = ReadonlyMap<string, Component>;

export const isComponent = (token: Token): token is ComponentTag => 'settings' in token;

// The attributes that every element of a page can have, and the one that makes any component a skeleton.
const OF_ANY_ELEMENT = /^(id|class|style|slot|role|tabindex|hidden|skeleton|(aria|data)-.+)$/;

function valueOf(text: string | null, type: string): SampleValue {
  if (type === 'boolean') {
    return text !== 'false';
  }
  return /^number\b(?! \| string)/.test(type) ? Number(text) : (text ?? '');
}

function settingsOf(values: Readonly<Record<string, SampleValue>>, component: Component): Setting[] {
  return Object.entries(values).map(([name, value]) => {
    const property = component.properties.find((one) => one.name === name);
    if (property === undefined) {
      throw new Error(`${component.tag} has no setting ${name}`);
    }
    return { property, value };
  });
}

function settingOf({ name, value }: Attribute, component: Component): Setting | null {
  const property = component.properties.find((one) => one.attribute === name);
  if (property !== undefined) {
    return { property, value: valueOf(value, property.type) };
  }
  if (OF_ANY_ELEMENT.test(name)) {
    return null;
  }
  throw new Error(`${component.tag} has no attribute ${name}`);
}

function componentTag(token: OpenTag, component: Component, inner: Sample['inner'] = {}): ComponentTag {
  const name = token.attributes.find((attribute) => attribute.name === INNER)?.value ?? '';
  const read = token.attributes.map((attribute) => ({ attribute, setting: settingOf(attribute, component) }));
  return {
    ...token,
    attributes: read.filter((one) => one.setting === null && one.attribute.name !== INNER).map((one) => one.attribute),
    settings: [...read.flatMap((one) => (one.setting === null ? [] : [one.setting])), ...settingsOf(inner[name] ?? {}, component)],
  };
}

/** Reads a sample. Stops at a setting that the component does not have. */
export function readSample(sample: Sample, components: Components): SampleToken[] {
  const inside = readMarkup(sample.html).map((token) => {
    const component = token.kind === 'open' ? components.get(token.tag) : undefined;
    return token.kind === 'open' && component !== undefined ? componentTag(token, component, sample.inner) : token;
  });
  if (sample.tag === undefined) {
    return inside;
  }
  const component = components.get(sample.tag);
  if (component === undefined) {
    throw new Error(`the library has no component ${sample.tag}`);
  }
  const tag: ComponentTag = { kind: 'open', tag: sample.tag, attributes: [], alone: false, settings: settingsOf(sample.settings ?? {}, component) };
  return [tag, ...inside, { kind: 'close', tag: sample.tag }];
}
