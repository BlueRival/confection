import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-footer.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-footer.css'), 'utf8');

describe('slide-footer', () => {
  it('styles the class cf-slide-footer', () => {
    expect(sheet).toMatch(/\.cf-slide-footer(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-slide-footer__logo'],
});
