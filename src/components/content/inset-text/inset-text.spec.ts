import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inset-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'inset-text.css'), 'utf8');

describe('inset-text', () => {
  it('styles the class bx-inset-text', () => {
    expect(sheet).toMatch(/\.bx-inset-text(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
