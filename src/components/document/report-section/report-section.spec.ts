import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './report-section.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'report-section.css'), 'utf8');

describe('report-section', () => {
  it('styles the class bx-report-section', () => {
    expect(sheet).toMatch(/\.bx-report-section(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-report-section__heading--level-2', 'bx-report-section__heading--level-3', 'bx-report-section__subsection', 'bx-report-section__subsections',
  ],
});
