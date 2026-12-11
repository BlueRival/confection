import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-control-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-control-block.css'), 'utf8');

describe('document-control-block', () => {
  it('styles the class bx-document-control-block', () => {
    expect(sheet).toMatch(/\.bx-document-control-block(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-document-control-block__value--in-review'],
});
