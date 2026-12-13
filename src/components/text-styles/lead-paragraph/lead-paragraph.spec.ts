import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './lead-paragraph.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'lead-paragraph.css'), 'utf8');

describe('lead-paragraph', () => {
  it('styles the class cf-lead-paragraph', () => {
    expect(sheet).toMatch(/\.cf-lead-paragraph(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
