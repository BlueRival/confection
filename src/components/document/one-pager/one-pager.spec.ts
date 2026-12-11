import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './one-pager.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'one-pager.css'), 'utf8');

describe('one-pager', () => {
  it('styles the class bx-one-pager', () => {
    expect(sheet).toMatch(/\.bx-one-pager(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
