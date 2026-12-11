import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './architecture-sheet.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'architecture-sheet.css'), 'utf8');

describe('architecture-sheet', () => {
  it('styles the class bx-architecture-sheet', () => {
    expect(sheet).toMatch(/\.bx-architecture-sheet(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-architecture-sheet__below', 'bx-architecture-sheet__strip'],
});
