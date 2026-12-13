import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-title-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-title-block.css'), 'utf8');

describe('document-title-block', () => {
  it('styles the class cf-document-title-block', () => {
    expect(sheet).toMatch(/\.cf-document-title-block(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-document-title-block--preview'],
});
