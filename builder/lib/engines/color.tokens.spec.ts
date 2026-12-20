import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, themeColors, withoutProperty } from '../../../spec-support/token-group.ts';
import { contrast } from './color.ts';

const tokens = groupTokens('semantic', 'color');

describe('the color tokens', () => {
  it('are written to color.dark.tokens.json and color.light.tokens.json', () => {
    expect(groupFiles('semantic', 'color')).toEqual(['color.dark.tokens.json', 'color.light.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });

  it('have the same tokens in the light file and in the dark file', () => {
    const pathsOf = (file: string): string[] => tokens.filter((one) => one.file === file).map((one) => one.path);
    expect(pathsOf('color.dark.tokens.json')).toEqual(pathsOf('color.light.tokens.json'));
  });

  // A label inside a series fill is small text, so it needs 4.5:1 on the fill it sits on, whichever series color that is.
  it.each(['light', 'dark'] as const)('give every chart series color a label color that reaches 4.5:1 on it, in the %s theme', (theme) => {
    const color = themeColors(theme);
    const slots = tokens
      .filter((one) => one.file === `color.${theme}.tokens.json` && one.path.startsWith('color.dataviz.categorical.'))
      .map((one) => one.path.split('.').at(-1));
    const low = slots.filter((slot) => contrast(color(`color.dataviz.on-categorical.${slot}`), color(`color.dataviz.categorical.${slot}`)) < 4.5);
    expect(slots.length).toBe(8);
    expect(low).toEqual([]);
  });
});
