import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './echart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './echart.samples.ts';

const TAGS = ['bx-echart'];

describe('echart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-echart with its defaults', async () => {
    const host = await mount('<bx-echart></bx-echart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['colorStart', 'height'],
});
