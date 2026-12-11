import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './email-preheader.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'email-preheader.css'), 'utf8');

describe('email-preheader', () => {
  it('styles the class bx-email-preheader', () => {
    expect(sheet).toMatch(/\.bx-email-preheader(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
