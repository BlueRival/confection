import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './data-flow-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'data-flow-connector.css'), 'utf8');

describe('data-flow-connector', () => {
  it('styles the class bx-data-flow-connector', () => {
    expect(sheet).toMatch(/\.bx-data-flow-connector(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
