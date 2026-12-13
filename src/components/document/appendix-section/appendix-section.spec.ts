import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './appendix-section.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'appendix-section.css'), 'utf8');

describe('appendix-section', () => {
  it('styles the class cf-appendix-section', () => {
    expect(sheet).toMatch(/\.cf-appendix-section(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
