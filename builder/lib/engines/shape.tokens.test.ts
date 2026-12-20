import { describe, expect, it } from 'vitest';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseConfig } from '../../config/parse-config.ts';
import { normalizeConfig } from './config.ts';
import { registryOf } from './registry.ts';
import { borderFile, shapeFile } from './shape.tokens.ts';
import { flatten } from './tokens.ts';

const registry = registryOf(STOCK_FOLDER);

const BASE = parseConfig({
  color: {
    brand: [{ name: 'blue', hex: '#2557d6' }],
    families: [
      { name: 'blue' },
      ...['red', 'purple', 'green', 'yellow', 'pink', 'cyan'].map((name) => ({ name, anchor: '#984FA6' })),
      { name: 'slate' },
    ],
    neutral: { name: 'slate', hueFrom: 'blue', tint: 'low' },
  },
  signature: { band: { style: 'gradient', stops: ['#112233', 'brand:blue'] } },
});

/** The radius that small parts get for a size of corner. */
const detailFor = (corners: 0 | 2 | 4 | 8 | 12 | 16 | 24) => {
  const config = normalizeConfig({ ...BASE, shape: { corners } }, { templatePrefix: 'tp' }, registry);
  return flatten(tokenTreeSchema.parse(shapeFile(config, [], registry))).get('radius.detail')?.$value;
};

describe('shapeFile', () => {
  it('gives small parts a corner that follows the corners of the config: square when they are square, rounder when they are round', () => {
    expect([detailFor(0), detailFor(2), detailFor(4), detailFor(8), detailFor(12), detailFor(24)]).toEqual([
      '{radius.none}',
      '{radius.sm}',
      '{radius.sm}',
      '{radius.md}',
      '{radius.md}',
      '{radius.md}',
    ]);
  });

  it('keeps containers at the largest radius, with a note, when they should be rounder than corners that are already the largest', () => {
    const notes: string[] = [];
    const config = normalizeConfig({ ...BASE, shape: { corners: 24, containers: 'rounder' } }, { templatePrefix: 'tp' }, registry);
    const tokens = flatten(tokenTreeSchema.parse(shapeFile(config, notes, registry)));
    expect(tokens.get('radius.container')?.$value).toBe(tokens.get('radius.control')?.$value);
    expect(notes).toEqual([expect.stringContaining('shape.containers is "rounder", but corners 24 is the largest radius step')]);
  });
});

/** The widths of the thin, the thick and the heavy border for a choice of lines. */
const widthsFor = (lines: 'fine' | 'regular' | 'strong') => {
  const config = normalizeConfig({ ...BASE, shape: { lines } }, { templatePrefix: 'tp' }, registry);
  const tokens = flatten(tokenTreeSchema.parse(borderFile(config, registry)));
  return ['thin', 'thick', 'heavy'].map((name) => Object(tokens.get(`border.width.${name}`)?.$value).value);
};

describe('borderFile', () => {
  it('makes every line thinner or thicker with the lines of the config, and keeps the focus ring at 2 px or more', () => {
    expect([widthsFor('fine'), widthsFor('regular'), widthsFor('strong')]).toEqual([
      [1, 2, 2],
      [1, 2, 4],
      [2, 3, 6],
    ]);
  });

  it('keeps the brand band out of the words when the brand has none', () => {
    const config = normalizeConfig({ ...BASE, signature: { band: { style: 'none' } } }, { templatePrefix: 'tp' }, registry);
    expect(flatten(borderFile(config, registry)).get('border.width.heavy')?.$description).toBe('Accent edges on one side of a container.');
  });
});
