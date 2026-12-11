import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'marker.css'), 'utf8');

describe('marker', () => {
  it('styles the class bx-marker', () => {
    expect(sheet).toMatch(/\.bx-marker(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });

  // The series colors reach 3:1 on the page, which is enough for large text and too little for small text.
  it('draws the letter of a glyph marker as large text', () => {
    const rule = sheet.split('.bx-marker--glyph {')[1]?.split('}')[0] ?? '';
    expect(rule).toContain('font-size: var(--bx-type-title-lg-font-size);');
  });
});
