import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './brand-band.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'brand-band.css'), 'utf8');

describe('brand-band', () => {
  it('styles the class bx-brand-band', () => {
    expect(sheet).toMatch(/\.bx-brand-band(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
