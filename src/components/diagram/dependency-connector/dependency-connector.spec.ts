import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './dependency-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'dependency-connector.css'), 'utf8');

describe('dependency-connector', () => {
  it('styles the class cf-dependency-connector', () => {
    expect(sheet).toMatch(/\.cf-dependency-connector(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
