import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-title.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'page-title.css'), 'utf8');

describe('page-title', () => {
  it('styles the class cf-page-title', () => {
    expect(sheet).toMatch(/\.cf-page-title(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
