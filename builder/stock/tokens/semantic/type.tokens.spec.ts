import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('semantic', 'type');

describe('the type tokens', () => {
  it('are written to type.tokens.json', () => {
    expect(groupFiles('semantic', 'type')).toEqual(['type.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
