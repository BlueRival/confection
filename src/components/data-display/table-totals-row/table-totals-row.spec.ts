import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'table-totals-row.css'), 'utf8');

describe('table-totals-row', () => {
  it('styles the class bx-table-totals-row', () => {
    expect(sheet).toMatch(/\.bx-table-totals-row(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
