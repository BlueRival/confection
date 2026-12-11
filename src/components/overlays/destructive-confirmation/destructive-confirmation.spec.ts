import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './destructive-confirmation.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'destructive-confirmation.css'), 'utf8');

describe('destructive-confirmation', () => {
  it('styles the class bx-destructive-confirmation', () => {
    expect(sheet).toMatch(/\.bx-destructive-confirmation(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
