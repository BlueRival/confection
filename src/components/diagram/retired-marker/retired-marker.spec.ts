import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './retired-marker.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'retired-marker.css'), 'utf8');

describe('retired-marker', () => {
  it('styles the class bx-retired-marker', () => {
    expect(sheet).toMatch(/\.bx-retired-marker(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
