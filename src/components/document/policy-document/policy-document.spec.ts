import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './policy-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'policy-document.css'), 'utf8');

describe('policy-document', () => {
  it('styles the class bx-policy-document', () => {
    expect(sheet).toMatch(/\.bx-policy-document(?![a-z0-9-])/);
  });

  // A browser puts a 0 in front of counters() for a list inside a container, and a page region that holds a document is a container.
  it('numbers each level from a counter of its own, never from counters()', () => {
    const drawn = [...sheet.matchAll(/content: (.*);/g)].map((match) => match[1]);
    expect(drawn).toEqual([
      'counter(bx-policy-section)',
      'counter(bx-policy-section) "." counter(bx-policy-clause)',
      'counter(bx-policy-section) "." counter(bx-policy-clause) "." counter(bx-policy-subclause)',
    ]);
  });

  it('starts the sections of a continuing page at the number the page gives', () => {
    expect(sheet).toContain('counter-reset: bx-policy-section calc(var(--bx-policy-document-first-section, 1) - 1);');
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
