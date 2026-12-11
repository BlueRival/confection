import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-title.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-title.css'), 'utf8');

describe('slide-title', () => {
  it('styles the class bx-slide-title', () => {
    expect(sheet).toMatch(/\.bx-slide-title(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
