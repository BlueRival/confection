import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-source-line.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-source-line.css'), 'utf8');

describe('slide-source-line', () => {
  it('styles the class bx-slide-source-line', () => {
    expect(sheet).toMatch(/\.bx-slide-source-line(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
