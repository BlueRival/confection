import { describe, expect, it } from 'vitest';
import { hexToRgb, luminanceRgb } from './color.ts';
import { GRADES, TARGET_Y, TOLERANCE, colorRamp, neutralRamp } from './ramps.ts';

// The grades whose luminance is further from its target than the tolerance.
const missed = (ramp: ReturnType<typeof colorRamp>): number[] =>
  GRADES.filter((grade) => Math.abs(luminanceRgb(hexToRgb(ramp[grade])) - TARGET_Y[grade]) > TOLERANCE * TARGET_Y[grade]);

describe('a ramp', () => {
  // The solved color of one dark grade of each of these misses its target when it is rounded to whole bytes.
  it.each(['#BD814E', '#BD815D', '#12D74A'])('of the color %s has the luminance of every grade', (anchor) => {
    expect(missed(colorRamp(anchor))).toEqual([]);
  });
  it.each(['#682C1A', '#BD8171'])('of grays with the hue of %s has the luminance of every grade', (hue) => {
    expect(missed(neutralRamp(hue, 'low'))).toEqual([]);
    expect(missed(neutralRamp(hue, 'medium'))).toEqual([]);
  });
});
