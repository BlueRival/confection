import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './executive-summary.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'executive-summary.css'), 'utf8');

describe('executive-summary', () => {
  it('styles the class bx-executive-summary', () => {
    expect(sheet).toMatch(/\.bx-executive-summary(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
