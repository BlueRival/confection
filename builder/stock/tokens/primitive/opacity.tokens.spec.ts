import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'opacity');

describe('the opacity tokens', () => {
  it('are written to opacity.tokens.json', () => {
    expect(groupFiles('primitive', 'opacity')).toEqual(['opacity.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
