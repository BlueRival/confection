import { describe, expect, it } from 'vitest';
import { colorsOfFile, readerOf } from './logo-file.ts';

const SVG = '<svg xmlns="http://www.w3.org/2000/svg"><rect width="9" height="9" fill="#0B5FA5"/></svg>';

describe('the colors of a logo that a visitor chose', () => {
  it('come from the text of an SVG', async () => {
    expect((await colorsOfFile(new File([SVG], 'Logo.SVG'))).map(({ hex }) => hex)).toEqual(['#0B5FA5']);
  });

  it('come from the pixels of a PNG', async () => {
    const pixels = { w: 2, h: 1, bpp: 4, data: new Uint8ClampedArray([200, 30, 30, 255, 0, 0, 255, 10]) };
    expect((await colorsOfFile(new File([''], 'logo.png'), async () => pixels)).map(({ hex }) => hex)).toEqual(['#C81E1E']);
  });

  it('ask for the picture until there is one', () => {
    expect(() => readerOf([])('./logo.svg')).toThrow('config.color.seeds.logo: Choose the picture of your logo.');
    expect(readerOf([{ hex: '#0B5FA5', share: 1 }])('./logo.svg')).toEqual([{ hex: '#0B5FA5', share: 1 }]);
  });
});
