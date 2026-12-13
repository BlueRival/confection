import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unavailable-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'unavailable-connector.css'), 'utf8');

describe('unavailable-connector', () => {
  it('styles the class cf-unavailable-connector', () => {
    expect(sheet).toMatch(/\.cf-unavailable-connector(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
