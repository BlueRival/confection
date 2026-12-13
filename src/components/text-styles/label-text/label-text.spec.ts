import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './label-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'label-text.css'), 'utf8');

describe('label-text', () => {
  it('styles the class cf-label-text', () => {
    expect(sheet).toMatch(/\.cf-label-text(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
