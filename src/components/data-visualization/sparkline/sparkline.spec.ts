import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './sparkline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sparkline.samples.ts';

const TAGS = ['bx-sparkline'];

describe('sparkline', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-sparkline with its defaults', async () => {
    const host = await mount('<bx-sparkline></bx-sparkline>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color'],
  classes: [
    'bx-sparkline', 'bx-sparkline__area', 'bx-sparkline__area--s2', 'bx-sparkline__area--s3', 'bx-sparkline__area--s4', 'bx-sparkline__area--s5',
    'bx-sparkline__area--s6', 'bx-sparkline__area--s7', 'bx-sparkline__area--s8', 'bx-sparkline__dot', 'bx-sparkline__dot--s2',
    'bx-sparkline__dot--s3', 'bx-sparkline__dot--s4', 'bx-sparkline__dot--s5', 'bx-sparkline__dot--s6', 'bx-sparkline__dot--s7',
    'bx-sparkline__dot--s8', 'bx-sparkline__line', 'bx-sparkline__line--s2', 'bx-sparkline__line--s3', 'bx-sparkline__line--s4',
    'bx-sparkline__line--s5', 'bx-sparkline__line--s6', 'bx-sparkline__line--s7', 'bx-sparkline__line--s8', 'bx-sparkline__ring',
  ],
});
