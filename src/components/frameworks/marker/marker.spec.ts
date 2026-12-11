import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './marker.samples.ts';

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

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-marker', 'bx-marker--dashed', 'bx-marker--entering', 'bx-marker--glyph', 'bx-marker--inline', 'bx-marker--outlined',
    'bx-marker--participant-1', 'bx-marker--participant-2', 'bx-marker--participant-3', 'bx-marker--participant-4', 'bx-marker--participant-5',
    'bx-marker--participant-6', 'bx-marker--participant-7', 'bx-marker--participant-8', 'bx-marker--preview', 'bx-marker--ring', 'bx-marker--square',
  ],
});
