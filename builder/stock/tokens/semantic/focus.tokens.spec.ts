import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('semantic', 'focus');

describe('the focus tokens', () => {
  it('are written to focus.tokens.json', () => {
    expect(groupFiles('semantic', 'focus')).toEqual(['focus.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
