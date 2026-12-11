import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './revision-history-table.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'revision-history-table.css'), 'utf8');

describe('revision-history-table', () => {
  it('styles the class bx-revision-history-table', () => {
    expect(sheet).toMatch(/\.bx-revision-history-table(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
