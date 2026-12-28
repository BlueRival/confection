import { describe, expect, it } from 'vitest';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseConfig } from '../../config/parse-config.ts';
import { normalizeConfig } from './config.ts';
import { registryOf } from './stock-registry.ts';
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
});

/** The step of the radius that each kind of part gets for a size of corner. */
const cornersFor = (corners: 0 | 2 | 4 | 8 | 12 | 16 | 24) => {
  const config = normalizeConfig({ ...BASE, shape: { corners } }, { templatePrefix: 'tp' }, registry);
  const tokens = flatten(tokenTreeSchema.parse(shapeFile(config, registry)));
  return ['detail', 'control', 'action', 'container', 'overlay', 'badge']
    .map((part) => JSON.stringify(tokens.get(`radius.${part}`)?.$value).replaceAll('"', ''))
    .join(' ');
};

describe('shapeFile', () => {
  it.each([
    [0, '{radius.none} {radius.none} {radius.none} {radius.none} {radius.none} {radius.none}'],
    [2, '{radius.sm} {radius.sm} {radius.sm} {radius.sm} {radius.md} {radius.pill}'],
    [4, '{radius.sm} {radius.md} {radius.md} {radius.md} {radius.lg} {radius.pill}'],
    [8, '{radius.md} {radius.lg} {radius.lg} {radius.lg} {radius.xl} {radius.pill}'],
    [12, '{radius.md} {radius.lg} {radius.pill} {radius.xl} {radius.2xl} {radius.pill}'],
    [16, '{radius.md} {radius.lg} {radius.pill} {radius.2xl} {radius.3xl} {radius.pill}'],
    [24, '{radius.md} {radius.xl} {radius.pill} {radius.3xl} {radius.3xl} {radius.pill}'],
  ] as const)('derives the corner of small parts, fields, buttons, cards, dialogs and badges from corners of %s', (corners, expected) => {
    expect(cornersFor(corners)).toBe(expected);
  });
});

/** The widths of the thin, the thick and the heavy border for a choice of lines. */
const widthsFor = (lines: 'fine' | 'regular' | 'strong') => {
  const config = normalizeConfig({ ...BASE, shape: { lines } }, { templatePrefix: 'tp' }, registry);
  const tokens = flatten(tokenTreeSchema.parse(borderFile(config, registry)));
  return ['thin', 'thick', 'heavy'].map((name) => Object(tokens.get(`border.width.${name}`)?.$value).value);
};

/** The width of the edge at the start of an item, for a size of corners. */
const edgeFor = (corners: 0 | 8 | 12 | 24) => {
  const config = normalizeConfig({ ...BASE, shape: { corners } }, { templatePrefix: 'tp' }, registry);
  return Object(flatten(tokenTreeSchema.parse(borderFile(config, registry))).get('border.width.edge')?.$value).value;
};

describe('borderFile', () => {
  it('makes every line thinner or thicker with the lines of the config, and keeps the focus ring at 2 px or more', () => {
    expect([widthsFor('fine'), widthsFor('regular'), widthsFor('strong')]).toEqual([
      [1, 2, 2],
      [1, 2, 4],
      [2, 3, 6],
    ]);
  });

  it('has a straight edge at the start of an item until the corners are too round for one', () => {
    expect(([0, 8, 12, 24] as const).map(edgeFor)).toEqual([4, 4, 0, 0]);
  });

  it('keeps the brand band out of the words when the brand has none', () => {
    const config = normalizeConfig(BASE, { templatePrefix: 'tp' }, registry);
    expect(flatten(borderFile(config, registry)).get('border.width.heavy')?.$description).toBe('Accent edges on one side of a container.');
  });
});
