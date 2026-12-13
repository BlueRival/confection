import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './cluster.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cluster.css'), 'utf8');

describe('cluster', () => {
  it('styles the class cf-cluster', () => {
    expect(sheet).toMatch(/\.cf-cluster(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-cluster--baseline', 'cf-cluster--loose', 'cf-cluster--nowrap'],
});
