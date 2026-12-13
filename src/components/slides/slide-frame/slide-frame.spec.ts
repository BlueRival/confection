import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-frame.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-frame.css'), 'utf8');

describe('slide-frame', () => {
  it('styles the class cf-slide-frame', () => {
    expect(sheet).toMatch(/\.cf-slide-frame(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-slide-frame__title--display-md', 'cf-slide-frame__title--display-sm'],
});
