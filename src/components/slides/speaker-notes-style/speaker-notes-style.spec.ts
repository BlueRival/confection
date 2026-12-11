import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './speaker-notes-style.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'speaker-notes-style.css'), 'utf8');

describe('speaker-notes-style', () => {
  it('styles the class bx-speaker-notes-style', () => {
    expect(sheet).toMatch(/\.bx-speaker-notes-style(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
