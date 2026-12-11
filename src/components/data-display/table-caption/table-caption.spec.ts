import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './table-caption.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'table-caption.css'), 'utf8');

describe('table-caption', () => {
  it('styles the class bx-table-caption', () => {
    expect(sheet).toMatch(/\.bx-table-caption(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
