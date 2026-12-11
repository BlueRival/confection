import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './phased-plan-sequence.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'phased-plan-sequence.css'), 'utf8');

describe('phased-plan-sequence', () => {
  it('styles the class bx-phased-plan-sequence', () => {
    expect(sheet).toMatch(/\.bx-phased-plan-sequence(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
