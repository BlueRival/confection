import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { z } from 'zod';
import { iconStyleOf, parseIconSets } from './icon-styles.ts';

const STOCK = z.record(z.string(), z.json()).parse(JSON.parse(fs.readFileSync(path.join(STOCK_FOLDER, 'icon-sets.json'), 'utf8')));

describe('the icon sets', () => {
  it('refuses a file whose default set of a type category is not one of its sets', () => {
    const data = { ...STOCK, setOfCategory: { ...z.record(z.string(), z.string()).parse(STOCK['setOfCategory']), mono: 'thick' } };
    expect(() => parseIconSets(data)).toThrow('mono gets "thick", which is not one of the sets: ');
  });

  it('give the style of a set by name, and refuse a name that is not a set', () => {
    const sets = parseIconSets(STOCK);
    expect(iconStyleOf('round', sets).lineCap).toBe('round');
    expect(() => iconStyleOf('thick', sets)).toThrow(`thick is not one of the icon sets: ${sets.names.join(', ')}`);
  });
});
