import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './boundary.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'boundary.css'), 'utf8');

describe('boundary', () => {
  it('styles the class bx-boundary', () => {
    expect(sheet).toMatch(/\.bx-boundary(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-boundary__canvas'],
});
