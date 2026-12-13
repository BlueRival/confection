import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './bidirectional-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'bidirectional-connector.css'), 'utf8');

describe('bidirectional-connector', () => {
  it('styles the class cf-bidirectional-connector', () => {
    expect(sheet).toMatch(/\.cf-bidirectional-connector(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
