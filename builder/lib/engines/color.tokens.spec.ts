import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../spec-support/token-group.ts';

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
});
