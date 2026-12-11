import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './stat-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stat-block.samples.ts';

const TAGS = ['bx-stat-block'];

describe('stat-block', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-stat-block with its defaults', async () => {
    const host = await mount('<bx-stat-block></bx-stat-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
  classes: ['bx-stat-block__delta--decrease'],
});
