import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './email-footer-with-legal-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'email-footer-with-legal-text.css'), 'utf8');

describe('email-footer-with-legal-text', () => {
  it('styles the class bx-email-footer-with-legal-text', () => {
    expect(sheet).toMatch(/\.bx-email-footer-with-legal-text(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
