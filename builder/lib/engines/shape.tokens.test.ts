import { describe, expect, it } from 'vitest';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseConfig } from '../../config/parse-config.ts';
import { normalizeConfig } from './config.ts';
import { registryOf } from './registry.ts';
import { shapeFile } from './shape.tokens.ts';
import { flatten } from './tokens.ts';

const registry = registryOf(STOCK_FOLDER);

const BASE = parseConfig({
  color: {
    brand: [{ name: 'blue', hex: '#2557d6' }],
    families: [{ name: 'blue' }, ...['red', 'purple', 'green', 'yellow', 'pink', 'cyan'].map((name) => ({ name, anchor: '#984FA6' })), { name: 'slate' }],
    neutral: { name: 'slate', hueFrom: 'blue', tint: 'low' },
  },
  signature: { band: { style: 'gradient', stops: ['#112233', 'brand:blue'] } },
});

/** The radius that small parts get for a size of corner. */
const detailFor = (corners: 0 | 2 | 4 | 8 | 12) => {
  const config = normalizeConfig({ ...BASE, shape: { corners } }, { templatePrefix: 'tp' }, registry);
  return flatten(tokenTreeSchema.parse(shapeFile(config, [], registry))).get('radius.detail')?.$value;
};

describe('shapeFile', () => {
  it('gives small parts a corner that follows the corners of the config: square when they are square, rounder when they are round', () => {
    expect([detailFor(0), detailFor(2), detailFor(4), detailFor(8), detailFor(12)]).toEqual([
      '{radius.none}',
      '{radius.sm}',
      '{radius.sm}',
      '{radius.md}',
      '{radius.md}',
    ]);
  });
});
