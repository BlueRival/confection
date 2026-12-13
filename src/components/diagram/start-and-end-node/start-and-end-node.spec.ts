import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './start-and-end-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'start-and-end-node.css'), 'utf8');

describe('start-and-end-node', () => {
  it('styles the class cf-start-and-end-node', () => {
    expect(sheet).toMatch(/\.cf-start-and-end-node(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
