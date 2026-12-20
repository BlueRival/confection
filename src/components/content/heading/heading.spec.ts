import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './heading.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'heading.css'), 'utf8');

describe('heading', () => {
  it('styles the class cf-heading', () => {
    expect(sheet).toMatch(/\.cf-heading(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-heading--display-md',
    'cf-heading--display-sm',
    'cf-heading--headline-lg',
    'cf-heading--headline-md',
    'cf-heading--headline-sm',
    'cf-heading--title-lg',
    'cf-heading--title-md',
  ],
});
