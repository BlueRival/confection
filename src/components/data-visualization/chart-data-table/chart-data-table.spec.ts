import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-data-table.css'), 'utf8');

describe('chart-data-table', () => {
  it('styles the class bx-chart-data-table', () => {
    expect(sheet).toMatch(/\.bx-chart-data-table(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
