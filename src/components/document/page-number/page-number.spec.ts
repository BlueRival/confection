import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-number.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'page-number.css'), 'utf8');

describe('page-number', () => {
  it('styles the class bx-page-number', () => {
    expect(sheet).toMatch(/\.bx-page-number(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
