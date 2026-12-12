import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './data-store-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'data-store-node.css'), 'utf8');

describe('data-store-node', () => {
  it('styles the class bx-data-store-node', () => {
    expect(sheet).toMatch(/\.bx-data-store-node(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
