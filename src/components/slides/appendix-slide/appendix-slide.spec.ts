import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './appendix-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'appendix-slide.css'), 'utf8');

describe('appendix-slide', () => {
  it('styles the class cf-appendix-slide', () => {
    expect(sheet).toMatch(/\.cf-appendix-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
