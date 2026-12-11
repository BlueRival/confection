import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './monospace-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'monospace-text.css'), 'utf8');

describe('monospace-text', () => {
  it('styles the class bx-monospace-text', () => {
    expect(sheet).toMatch(/\.bx-monospace-text(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
