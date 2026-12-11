import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-frame.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-frame.css'), 'utf8');

describe('slide-frame', () => {
  it('styles the class bx-slide-frame', () => {
    expect(sheet).toMatch(/\.bx-slide-frame(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-slide-frame__title--display-md', 'bx-slide-frame__title--display-sm'],
});
