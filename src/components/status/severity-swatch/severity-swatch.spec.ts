import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './severity-swatch.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'severity-swatch.css'), 'utf8');

describe('severity-swatch', () => {
  it('styles the class bx-severity-swatch', () => {
    expect(sheet).toMatch(/\.bx-severity-swatch(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
