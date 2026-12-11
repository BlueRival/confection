import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './agenda-item.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'agenda-item.css'), 'utf8');

describe('agenda-item', () => {
  it('styles the class bx-agenda-item', () => {
    expect(sheet).toMatch(/\.bx-agenda-item(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
