import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unavailable-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'unavailable-connector.css'), 'utf8');

describe('unavailable-connector', () => {
  it('styles the class bx-unavailable-connector', () => {
    expect(sheet).toMatch(/\.bx-unavailable-connector(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
