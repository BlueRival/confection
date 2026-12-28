import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './citation-reference.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'citation-reference.css'), 'utf8');

describe('citation-reference', () => {
  it('styles the class cf-citation-reference', () => {
    expect(sheet).toMatch(/\.cf-citation-reference(?![a-z0-9-])/);
  });

  // The text of a document names its sources by number. A browser gives a screen reader the number of a counter style, and not a number that a
  // marker gets from `content`.
  it('numbers the sources with a counter style, so that a screen reader says the number', () => {
    expect(sheet).toMatch(/@counter-style cf-citation-reference \{[^}]*prefix: "\[";[^}]*suffix: "\]";/);
    expect(sheet).toContain('list-style: cf-citation-reference;');
    expect(sheet).not.toContain('content:');
  });
});

checkContract(import.meta.dirname, samples);
