import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './retired-marker.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'retired-marker.css'), 'utf8');

describe('retired-marker', () => {
  it('styles the class cf-retired-marker', () => {
    expect(sheet).toMatch(/\.cf-retired-marker(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
