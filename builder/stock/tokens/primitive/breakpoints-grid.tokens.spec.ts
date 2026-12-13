import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'breakpoints-grid');

describe('the breakpoints-grid tokens', () => {
  it('are written to breakpoints-grid.tokens.json', () => {
    expect(groupFiles('primitive', 'breakpoints-grid')).toEqual(['breakpoints-grid.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
