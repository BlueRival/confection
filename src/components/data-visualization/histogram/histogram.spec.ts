import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './histogram.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './histogram.samples.ts';

const TAGS = ['bx-histogram'];

describe('histogram', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-histogram with its defaults', async () => {
    const host = await mount('<bx-histogram></bx-histogram>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'format', 'size'],
  classes: [
    'bx-histogram__bar', 'bx-histogram__bar--active', 'bx-histogram__bar--s2', 'bx-histogram__bar--s3', 'bx-histogram__bar--s4',
    'bx-histogram__bar--s5', 'bx-histogram__bar--s6', 'bx-histogram__bar--s7', 'bx-histogram__bar--s8', 'bx-histogram__value',
  ],
});
