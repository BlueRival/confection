import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-title-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-title-block.css'), 'utf8');

describe('document-title-block', () => {
  it('styles the class bx-document-title-block', () => {
    expect(sheet).toMatch(/\.bx-document-title-block(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-document-title-block--preview'],
});
