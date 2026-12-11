import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './recommendation-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'recommendation-block.css'), 'utf8');

describe('recommendation-block', () => {
  it('styles the class bx-recommendation-block', () => {
    expect(sheet).toMatch(/\.bx-recommendation-block(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
