import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './icon.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'icon.css'), 'utf8');

describe('icon', () => {
  it('styles the class bx-icon', () => {
    expect(sheet).toMatch(/\.bx-icon(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
