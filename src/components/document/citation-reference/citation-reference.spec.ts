import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './citation-reference.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'citation-reference.css'), 'utf8');

describe('citation-reference', () => {
  it('styles the class bx-citation-reference', () => {
    expect(sheet).toMatch(/\.bx-citation-reference(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
