import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './report-section.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'report-section.css'), 'utf8');

describe('report-section', () => {
  it('styles the class cf-report-section', () => {
    expect(sheet).toMatch(/\.cf-report-section(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-report-section__heading--level-2',
    'cf-report-section__heading--level-3',
    'cf-report-section__subsection',
    'cf-report-section__subsections',
  ],
});
