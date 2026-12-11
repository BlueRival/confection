import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './print-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './print-this-page.samples.ts';

const TAGS = ['bx-print-this-page'];

describe('print-this-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-print-this-page with its defaults', async () => {
    const host = await mount('<bx-print-this-page></bx-print-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
