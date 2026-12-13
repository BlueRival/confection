import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'shadow');

describe('the shadow tokens', () => {
  it('are written to shadow.tokens.json', () => {
    expect(groupFiles('primitive', 'shadow')).toEqual(['shadow.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
