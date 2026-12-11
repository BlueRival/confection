import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './mini-bars.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './mini-bars.samples.ts';

const TAGS = ['bx-mini-bars'];

describe('mini-bars', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-mini-bars with its defaults', async () => {
    const host = await mount('<bx-mini-bars></bx-mini-bars>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['color', 'emphasizeLast', 'format'],
  classes: [
    'bx-mini-bars', 'bx-mini-bars__bar', 'bx-mini-bars__bar--muted', 'bx-mini-bars__bar--s2', 'bx-mini-bars__bar--s3', 'bx-mini-bars__bar--s4',
    'bx-mini-bars__bar--s5', 'bx-mini-bars__bar--s6', 'bx-mini-bars__bar--s7', 'bx-mini-bars__bar--s8', 'bx-mini-bars__baseline',
  ],
});
