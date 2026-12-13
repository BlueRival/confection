import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './table-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'table-slide.css'), 'utf8');

describe('table-slide', () => {
  it('styles the class bx-table-slide', () => {
    expect(sheet).toMatch(/\.bx-table-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
