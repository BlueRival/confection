import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-page.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-page.css'), 'utf8');

describe('document-page', () => {
  it('styles the class bx-document-page', () => {
    expect(sheet).toMatch(/\.bx-document-page(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-document-page--compact-margins', 'bx-document-page--inset-band', 'bx-document-page__band', 'bx-document-page__figure',
    'bx-document-page__figure-list', 'bx-document-page__figures', 'bx-document-page__figures-period',
  ],
});
