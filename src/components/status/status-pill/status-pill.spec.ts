import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-pill.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'status-pill.css'), 'utf8');

describe('status-pill', () => {
  it('styles the class cf-status-pill', () => {
    expect(sheet).toMatch(/\.cf-status-pill(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
