import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './decision-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'decision-node.css'), 'utf8');

describe('decision-node', () => {
  it('styles the class cf-decision-node', () => {
    expect(sheet).toMatch(/\.cf-decision-node(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
