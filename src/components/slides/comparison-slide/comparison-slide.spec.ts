import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './comparison-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'comparison-slide.css'), 'utf8');

describe('comparison-slide', () => {
  it('styles the class bx-comparison-slide', () => {
    expect(sheet).toMatch(/\.bx-comparison-slide(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
