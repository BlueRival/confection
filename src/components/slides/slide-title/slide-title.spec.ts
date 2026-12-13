import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-title.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-title.css'), 'utf8');

describe('slide-title', () => {
  it('styles the class cf-slide-title', () => {
    expect(sheet).toMatch(/\.cf-slide-title(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
