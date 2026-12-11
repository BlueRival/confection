import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './memo-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'memo-document.css'), 'utf8');

describe('memo-document', () => {
  it('styles the class bx-memo-document', () => {
    expect(sheet).toMatch(/\.bx-memo-document(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
