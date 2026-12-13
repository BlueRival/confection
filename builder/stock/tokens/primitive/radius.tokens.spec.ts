import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'radius');

describe('the radius tokens', () => {
  it('are written to radius.tokens.json', () => {
    expect(groupFiles('primitive', 'radius')).toEqual(['radius.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
