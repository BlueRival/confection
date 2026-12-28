import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './marker.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'marker.css'), 'utf8');

describe('marker', () => {
  it('styles the class cf-marker', () => {
    expect(sheet).toMatch(/\.cf-marker(?![a-z0-9-])/);
  });

  // The series colors reach 3:1 on the page, which is enough for large text and too little for small text.
  it('draws the letter of a glyph marker as large text', () => {
    const rule = sheet.split('.cf-marker--glyph {')[1]?.split('}')[0] ?? '';
    expect(rule).toContain('font-size: var(--cf-type-title-lg-font-size);');
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-marker',
    'cf-marker--dashed',
    'cf-marker--entering',
    'cf-marker--glyph',
    'cf-marker--inline',
    'cf-marker--outlined',
    'cf-marker--participant-1',
    'cf-marker--participant-2',
    'cf-marker--participant-3',
    'cf-marker--participant-4',
    'cf-marker--participant-5',
    'cf-marker--participant-6',
    'cf-marker--participant-7',
    'cf-marker--participant-8',
    'cf-marker--preview',
    'cf-marker--ring',
    'cf-marker--square',
  ],
});
