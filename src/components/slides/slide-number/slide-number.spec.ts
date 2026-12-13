import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-number.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-number.css'), 'utf8');

describe('slide-number', () => {
  it('styles the class cf-slide-number', () => {
    expect(sheet).toMatch(/\.cf-slide-number(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
