import { describe, expect, it } from 'vitest';
import { describeColor, harmonyColor } from './harmony.ts';

const BLUE = '#2557D6';
const turnOf = (from: string, to: string): number => Math.round((describeColor(to).h - describeColor(from).h + 360) % 360);

describe('harmonyColor', () => {
  it.each([
    ['analogous', 30, 330],
    ['complementary', 180, 180],
    ['split-complementary', 150, 210],
    ['triadic', 120, 240],
    ['tetradic', 90, 270],
  ] as const)('turns the hue by the step of the %s harmony, to either side', (harmony, clockwise, counterclockwise) => {
    // Colors of a screen cannot hold every hue at full strength, so the hue may move by a few degrees.
    expect(Math.abs(turnOf(BLUE, harmonyColor(BLUE, harmony)) - clockwise)).toBeLessThan(8);
    expect(Math.abs(turnOf(BLUE, harmonyColor(BLUE, harmony, 'counterclockwise')) - counterclockwise)).toBeLessThan(8);
  });

  it('keeps the hue in the monochromatic harmony, and makes a dark color lighter and a light one darker', () => {
    const [dark, light] = [describeColor(harmonyColor('#0B2545', 'monochromatic')), describeColor(harmonyColor('#FFD600', 'monochromatic'))];
    expect(dark.l).toBeGreaterThan(describeColor('#0B2545').l + 0.1);
    expect(light.l).toBeLessThan(describeColor('#FFD600').l - 0.1);
    expect(Math.abs(turnOf('#0B2545', harmonyColor('#0B2545', 'monochromatic')))).toBeLessThan(8);
  });

  it.each(['#0B2545', '#FFD600', '#222222', '#F2F2E6'])('makes a color that is seen as one beside %s', (main) => {
    const made = describeColor(harmonyColor(main, 'complementary'));
    expect(made.c).toBeGreaterThan(0.06);
    expect(made.l).toBeGreaterThan(0.45);
    expect(made.l).toBeLessThan(0.8);
  });
});
