import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './progress-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './progress-bar.samples.ts';

const TAGS = ['bx-progress-bar'];

describe('progress-bar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-progress-bar with its defaults', async () => {
    const host = await mount('<bx-progress-bar></bx-progress-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size', 'variant'],
});
