// The lists and objects that a sample gives its components. Code holds each in a constant with the name of the setting, so that the markup stays short.
import type { SampleValue } from '../../spec-support/sample.ts';
import { isComponent } from './sample-code.ts';
import type { SampleToken, Setting } from './sample-code.ts';

export interface Constant {
  readonly name: string;
  readonly value: SampleValue;
  /** The component that takes it, and the setting. */
  readonly tag: string;
  readonly setting: string;
}

export const isList = (value: SampleValue): boolean => typeof value === 'object' && value !== null;

/** The constants of a sample. The same value for two settings of one name is one constant, and another value gets a number after the name. */
export function constantsOf(tokens: readonly SampleToken[]): Constant[] {
  const constants: Constant[] = [];
  const settings = tokens.filter(isComponent).flatMap((token) => token.settings.map((setting) => ({ tag: token.tag, setting })));
  for (const { tag, setting } of settings) {
    const { value, property } = setting;
    if (!isList(value) || constantFor(setting, constants) !== null) {
      continue;
    }
    const taken = constants.filter((one) => one.setting === property.name).length;
    constants.push({ name: taken === 0 ? property.name : `${property.name}${taken + 1}`, value, tag, setting: property.name });
  }
  return constants;
}

/** The name of the constant that holds the value of a setting, or null when the setting has none. */
export function constantFor({ property, value }: Setting, constants: readonly Constant[]): string | null {
  return constants.find((one) => one.setting === property.name && JSON.stringify(one.value) === JSON.stringify(value))?.name ?? null;
}
