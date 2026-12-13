import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'color-ramps');

describe('the color-ramps tokens', () => {
  it('are written to color-ramps.tokens.json', () => {
    expect(groupFiles('primitive', 'color-ramps')).toEqual(['color-ramps.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
