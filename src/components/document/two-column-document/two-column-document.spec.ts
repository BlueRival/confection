import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './two-column-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'two-column-document.css'), 'utf8');

describe('two-column-document', () => {
  it('styles the class cf-two-column-document', () => {
    expect(sheet).toMatch(/\.cf-two-column-document(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-two-column-document__subheading'],
});
