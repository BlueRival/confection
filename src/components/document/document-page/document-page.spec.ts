import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-page.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-page.css'), 'utf8');

describe('document-page', () => {
  it('styles the class cf-document-page', () => {
    expect(sheet).toMatch(/\.cf-document-page(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-document-page--compact-margins',
    'cf-document-page--inset-band',
    'cf-document-page__band',
    'cf-document-page__figure',
    'cf-document-page__figure-list',
    'cf-document-page__figures',
    'cf-document-page__figures-period',
  ],
});
