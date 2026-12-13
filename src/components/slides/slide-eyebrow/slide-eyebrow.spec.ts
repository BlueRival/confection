import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-eyebrow.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-eyebrow.css'), 'utf8');

describe('slide-eyebrow', () => {
  it('styles the class cf-slide-eyebrow', () => {
    expect(sheet).toMatch(/\.cf-slide-eyebrow(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
