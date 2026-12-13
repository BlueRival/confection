import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../spec-support/token-group.ts';

const tokens = groupTokens('semantic', 'shape');

describe('the shape tokens', () => {
  it('are written to shape.tokens.json', () => {
    expect(groupFiles('semantic', 'shape')).toEqual(['shape.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
