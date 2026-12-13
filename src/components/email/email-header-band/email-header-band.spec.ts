import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './email-header-band.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'email-header-band.css'), 'utf8');

describe('email-header-band', () => {
  it('styles the class cf-email-header-band', () => {
    expect(sheet).toMatch(/\.cf-email-header-band(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
