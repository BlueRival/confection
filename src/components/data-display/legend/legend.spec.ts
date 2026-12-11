import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './legend.samples.ts';

const TAGS = ['bx-legend'];

describe('legend', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-legend with its defaults', async () => {
    const host = await mount('<bx-legend></bx-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['layout', 'shape'],
  classes: ['bx-legend__swatch--5', 'bx-legend__swatch--6', 'bx-legend__swatch--7', 'bx-legend__swatch--8'],
});
