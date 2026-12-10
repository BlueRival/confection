import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('semantic', 'elevation');

describe('the elevation tokens', () => {
  it('are written to elevation.dark.tokens.json and elevation.light.tokens.json', () => {
    expect(groupFiles('semantic', 'elevation')).toEqual(['elevation.dark.tokens.json', 'elevation.light.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });

  it('have the same tokens in the light file and in the dark file', () => {
    const pathsOf = (file: string): string[] => tokens.filter((one) => one.file === file).map((one) => one.path);
    expect(pathsOf('elevation.dark.tokens.json')).toEqual(pathsOf('elevation.light.tokens.json'));
  });
});
