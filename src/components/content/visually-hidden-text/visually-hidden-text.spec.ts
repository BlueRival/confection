import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './visually-hidden-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'visually-hidden-text.css'), 'utf8');

describe('visually-hidden-text', () => {
  it('styles the class cf-visually-hidden-text', () => {
    expect(sheet).toMatch(/\.cf-visually-hidden-text(?![a-z0-9-])/);
  });
});

// The line for the inbox is of use in an email only, and a page has nothing to show of it.
checkContract(import.meta.dirname, samples, { classes: ['cf-visually-hidden-text--inbox'] });
