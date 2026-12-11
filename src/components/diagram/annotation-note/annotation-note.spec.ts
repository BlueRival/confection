import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './annotation-note.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'annotation-note.css'), 'utf8');

describe('annotation-note', () => {
  it('styles the class bx-annotation-note', () => {
    expect(sheet).toMatch(/\.bx-annotation-note(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
