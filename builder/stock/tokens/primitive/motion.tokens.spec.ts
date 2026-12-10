import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'motion');

describe('the motion tokens', () => {
  it('are written to motion.tokens.json', () => {
    expect(groupFiles('primitive', 'motion')).toEqual(['motion.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
