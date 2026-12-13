import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './decision-request.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'decision-request.css'), 'utf8');

describe('decision-request', () => {
  it('styles the class cf-decision-request', () => {
    expect(sheet).toMatch(/\.cf-decision-request(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-decision-request__option--recommended'],
});
