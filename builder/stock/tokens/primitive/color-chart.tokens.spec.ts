import { describe, expect, it } from 'vitest';
import { groupFiles, groupTokens, withoutProperty } from '../../../../spec-support/token-group.ts';

const tokens = groupTokens('primitive', 'color-chart');

describe('the color-chart tokens', () => {
  it('are written to color-chart.tokens.json', () => {
    expect(groupFiles('primitive', 'color-chart')).toEqual(['color-chart.tokens.json']);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('each have a custom property', () => {
    expect(withoutProperty(tokens)).toEqual([]);
  });
});
