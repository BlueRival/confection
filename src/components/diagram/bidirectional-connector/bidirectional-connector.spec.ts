import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './bidirectional-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'bidirectional-connector.css'), 'utf8');

describe('bidirectional-connector', () => {
  it('styles the class bx-bidirectional-connector', () => {
    expect(sheet).toMatch(/\.bx-bidirectional-connector(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
