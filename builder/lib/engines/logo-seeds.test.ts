import { deflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import { parseTokenRoles } from '../../pipeline/token-roles.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { generateTokens } from './index.ts';
import { decodePng, seedsFromLogo } from './logo-seeds.ts';
import { registryOf } from './stock-registry.ts';

const chunk = (type: string, data: Buffer): Buffer => {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  return Buffer.concat([length, Buffer.from(type, 'ascii'), data, Buffer.alloc(4)]);
};

interface Picture {
  readonly width: number;
  readonly rows: readonly (readonly number[])[];
  readonly depth?: number;
  readonly colorType?: number;
  readonly interlace?: number;
  /** The number of rows the header names, when it is not the number of rows there are. */
  readonly height?: number;
}

// A PNG of rows of bytes, each row with its filter byte first.
function png({ width, rows, depth = 8, colorType = 6, interlace = 0, height = rows.length }: Picture): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([depth, colorType, 0, 0, interlace], 8);
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.from(rows.flat()))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const GREEN = [45, 106, 79, 255];
const CLEAR = [0, 0, 0, 0];
const GRAY = [128, 128, 128, 255];

describe('seedsFromLogo', () => {
  it('reads the colors of an SVG, the one with the most share times strength of color first, and leaves out black, white, and gray', () => {
    const svg =
      '<svg><path fill="#2D6A4F"/><path fill="#2D6A4F"/><path stroke="rgb(173, 47, 34)"/><path fill="white"/><path fill="#888"/><stop stop-color="navy"/><path fill="none"/></svg>';
    const colors = seedsFromLogo(Buffer.from(svg));
    expect(colors.map((color) => color.hex)).toEqual(['#000080', '#AD2F22', '#2D6A4F']);
    expect(colors.map((color) => color.share)).toEqual([0.25, 0.25, 0.5]);
  });

  it('takes two close shades for one color, nearer to the one there is more of', () => {
    const paths = ['#2D6A4F', '#2D6A4F', '#2D6A4F', '#3A7D5E', '#AD2F22'].map((color) => `<path fill="${color}"/>`).join('');
    expect(seedsFromLogo(Buffer.from(`<svg>${paths}</svg>`))).toEqual([
      { hex: '#306F53', share: 0.8 },
      { hex: '#AD2F22', share: 0.2 },
    ]);
  });

  it('reads the colored and solid pixels of a PNG, whatever filter a row has', () => {
    const none = [0, ...GREEN, ...GREEN, ...CLEAR, ...GRAY];
    const sub = [1, ...GREEN, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const up = [2, ...Array.from({ length: 16 }, () => 0)];
    // The first pixel of this row has nothing to its left, so it is written as what the pixel above lacks of its half.
    const average = [3, ...GREEN.map((value) => value - (value >> 1)), ...Array.from({ length: 12 }, () => 0)];
    const paeth = [4, ...Array.from({ length: 16 }, () => 0)];
    const colors = seedsFromLogo(png({ width: 4, rows: [none, sub, up, average, paeth] }));
    expect(colors).toHaveLength(1);
    expect(colors[0]?.hex).toBe('#2D6A4F');
  });

  it('fills a Paeth row from the pixel above and to the left when that one is the nearest', () => {
    // In each channel the left pixel is 100, the one above 200 and the one between them 150: the guess is 100 + 200 - 150, so the one between is taken.
    const first = [0, 150, 150, 150, 200, 200, 200];
    const second = [4, 256 - 50, 256 - 50, 256 - 50, 0, 0, 0];
    expect([...decodePng(png({ width: 2, colorType: 2, rows: [first, second] })).data.subarray(6)]).toEqual([100, 100, 100, 150, 150, 150]);
  });

  it('reads a PNG that was cut short as far as it goes', () => {
    expect(seedsFromLogo(png({ width: 1, rows: [[0, ...GREEN]], height: 3 }))).toEqual([{ hex: '#2D6A4F', share: 1 }]);
  });

  it('leaves out a pixel that a row cut short does not have', () => {
    expect(seedsFromLogo(png({ width: 2, rows: [[0, ...GREEN]] }))).toEqual([{ hex: '#2D6A4F', share: 1 }]);
  });

  it('reads a large PNG on a grid', () => {
    const row = [0, ...Array.from({ length: 300 }, () => GREEN).flat()];
    expect(seedsFromLogo(png({ width: 300, rows: Array.from({ length: 300 }, () => row) }))).toEqual([{ hex: '#2D6A4F', share: 1 }]);
  });

  it('reads the short form of a hex color, and no color from a word that is none', () => {
    const svg = '<svg><path fill="#C22"/><path fill="url"/><path style="fill:rgb(400,0,0)"/></svg>';
    expect(seedsFromLogo(Buffer.from(svg)).map((color) => color.hex)).toEqual(['#FF0000', '#CC2222']);
  });

  it('reads a PNG with no opacity', () => {
    const colors = seedsFromLogo(png({ width: 2, colorType: 2, rows: [[0, 45, 106, 79, 173, 47, 34]] }));
    expect(colors.map((color) => color.hex).toSorted()).toEqual(['#2D6A4F', '#AD2F22']);
  });

  it.each([
    ['a file that is neither an SVG nor a PNG', Buffer.from('GIF89a'), 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG'],
    ['a PNG with a palette', png({ width: 1, colorType: 3, rows: [[0, 0]] }), 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG'],
    ['a PNG of 16 bits', png({ width: 1, depth: 16, rows: [[0, 0, 0, 0, 0, 0, 0, 0, 0]] }), 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG'],
    ['an interlaced PNG', png({ width: 1, interlace: 1, rows: [[0, ...GREEN]] }), 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG'],
    [
      'a logo with no color',
      Buffer.from('<svg><path fill="black"/><path fill="#FFFFFF"/></svg>'),
      'The logo has no colored area that is large enough',
    ],
  ])('refuses %s', (_what, buffer, message) => {
    expect(() => seedsFromLogo(buffer)).toThrow(message);
  });
});

const colorsOfLogo = () => seedsFromLogo(Buffer.from('<svg><path fill="#2D6A4F"/></svg>'));

describe('a config that takes its key colors from a logo', () => {
  const registry = registryOf(STOCK_FOLDER);
  const context = { templatePrefix: 'cf', registry, tokenRoles: parseTokenRoles(registry.text('token-roles.json')) };
  const config = parseConfig({ color: { seeds: { from: 'logo', logo: 'logo/mark.svg' } } });

  it('gets the token files of the colors of the logo, and a line that says which they are', () => {
    const tokens = generateTokens(config, { ...context, colorsOfLogo });
    expect(tokens.report.join('\n')).toContain('Key colors read from the logo logo/mark.svg, strongest first: 1. #2D6A4F (100.0 percent).');
    expect([...tokens.files.keys()].some((file) => file.endsWith('.tokens.json'))).toBe(true);
  });

  it('is told so with nothing that reads the logo', () => {
    expect(() => generateTokens(config, context)).toThrow('the logo cannot be read because no reader was given');
  });
});
