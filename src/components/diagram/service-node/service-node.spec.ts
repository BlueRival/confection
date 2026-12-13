import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './service-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'service-node.css'), 'utf8');

describe('service-node', () => {
  it('styles the class cf-service-node', () => {
    expect(sheet).toMatch(/\.cf-service-node(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-service-node__status--error', 'cf-service-node__status--info'],
});
