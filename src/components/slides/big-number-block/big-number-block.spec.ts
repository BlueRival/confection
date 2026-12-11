import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './big-number-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'big-number-block.css'), 'utf8');

describe('big-number-block', () => {
  it('styles the class bx-big-number-block', () => {
    expect(sheet).toMatch(/\.bx-big-number-block(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
