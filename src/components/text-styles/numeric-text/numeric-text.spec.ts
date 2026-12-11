import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './numeric-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'numeric-text.css'), 'utf8');

describe('numeric-text', () => {
  it('styles the class bx-numeric-text', () => {
    expect(sheet).toMatch(/\.bx-numeric-text(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
