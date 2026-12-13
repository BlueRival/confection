import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './cover-page.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cover-page.css'), 'utf8');

describe('cover-page', () => {
  it('styles the class cf-cover-page', () => {
    expect(sheet).toMatch(/\.cf-cover-page(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
