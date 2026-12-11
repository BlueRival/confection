import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skip-link.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'skip-link.css'), 'utf8');

describe('skip-link', () => {
  it('styles the class bx-skip-link', () => {
    expect(sheet).toMatch(/\.bx-skip-link(?![a-z0-9-])/);
  });

  // A page that is shown inside another page has no top of the window to park the link above, so the link also draws nothing until it has the focus.
  it('draws nothing until the link has the focus or is the visible variant', () => {
    const rule = (selector: string): string => sheet.split(`${selector} {`)[1]?.split('}')[0] ?? '';
    expect([/opacity: 0;/.test(rule('  .bx-skip-link')), /opacity: 1;/.test(rule('  .bx-skip-link:focus,\n  .bx-skip-link--visible'))]).toEqual([true, true]);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
