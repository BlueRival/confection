import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './percent-sparkline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './percent-sparkline.samples.ts';

const TAGS = ['bx-percent-sparkline'];

describe('percent-sparkline', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-percent-sparkline with its defaults', async () => {
    const host = await mount('<bx-percent-sparkline></bx-percent-sparkline>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color', 'size'],
  classes: ['bx-percent-sparkline--lg', 'bx-percent-sparkline__scale', 'bx-percent-sparkline__target'],
});
