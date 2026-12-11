import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './letter-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'letter-document.css'), 'utf8');

describe('letter-document', () => {
  it('styles the class bx-letter-document', () => {
    expect(sheet).toMatch(/\.bx-letter-document(?![a-z0-9-])/);
  });

  // The frame of the signature field stands clear of the name, and it is moved out by the same distance, so the name stays in line with the text of the letter.
  it('keeps the frame of the signature field clear of the name, and the name in line with the letter', () => {
    const field = /\.bx-letter-document__signature-field \{([^}]*)\}/.exec(sheet)?.[1] ?? '';
    expect(field).toContain('padding: var(--bx-space-150);');
    expect(field).toContain('margin-inline-start: calc(-1 * (var(--bx-space-150) + var(--bx-border-width-thin)));');
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
