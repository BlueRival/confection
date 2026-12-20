import { describe, expect, it } from 'vitest';
import { bandImageOf, bandImageRule } from './band-image.ts';

const bandOf = (count: number, style: string) => bandImageOf({ band: { count, style } }, 'zz');
const color = (index: number): string => `var(--zz-color-signature-band-${index})`;

describe('the picture of the band', () => {
  it('spreads the colors of a gradient evenly from 0 to 100 percent', () => {
    expect(bandOf(3, 'gradient')).toEqual({
      property: '--zz-signature-band-image',
      value: `linear-gradient(to right,${color(1)} 0%,${color(2)} 50%,${color(3)} 100%)`,
    });
  });

  it('gives each color of stripes an equal block', () => {
    expect(bandOf(3, 'stripes')?.value).toBe(`linear-gradient(to right,${color(1)} 0 33.33%,${color(2)} 33.33% 66.67%,${color(3)} 66.67% 100%)`);
  });

  it('starts at 0 percent when there is one color', () => {
    expect(bandOf(1, 'gradient')?.value).toBe(`linear-gradient(to right,${color(1)} 0%)`);
  });

  it('is nothing for a config with no color of the band or with the style none, and then there is no rule', () => {
    expect([bandOf(0, 'gradient'), bandOf(3, 'none')]).toEqual([undefined, undefined]);
    expect(bandImageRule(undefined)).toBe('');
  });

  it('is set on the root of the page', () => {
    expect(bandImageRule({ property: '--zz-a', value: 'red' })).toBe(':root{--zz-a:red}');
  });
});
