import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'color-brand');

describe('the color-brand tokens', () => {
  it('are written to color-brand.tokens.json', () => {
    expect(groupFiles('primitive', 'color-brand')).toEqual(['color-brand.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
