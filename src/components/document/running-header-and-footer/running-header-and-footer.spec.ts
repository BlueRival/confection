import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './running-header-and-footer.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'running-header-and-footer.css'), 'utf8');

describe('running-header-and-footer', () => {
  it('styles the class cf-running-header-and-footer', () => {
    expect(sheet).toMatch(/\.cf-running-header-and-footer(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
