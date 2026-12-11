import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './interactive-legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './interactive-legend.samples.ts';

const TAGS = ['bx-interactive-legend'];

describe('interactive-legend', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-interactive-legend with its defaults', async () => {
    const host = await mount('<bx-interactive-legend></bx-interactive-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['minVisible'],
  classes: [
    'bx-interactive-legend__swatch--5', 'bx-interactive-legend__swatch--6', 'bx-interactive-legend__swatch--7', 'bx-interactive-legend__swatch--8',
  ],
});
