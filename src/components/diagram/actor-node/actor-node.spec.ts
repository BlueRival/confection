import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './actor-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'actor-node.css'), 'utf8');

describe('actor-node', () => {
  it('styles the class cf-actor-node', () => {
    expect(sheet).toMatch(/\.cf-actor-node(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
