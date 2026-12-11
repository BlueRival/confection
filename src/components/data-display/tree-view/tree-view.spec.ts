import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './tree-view.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tree-view.samples.ts';

const TAGS = ['bx-tree-view'];

describe('tree-view', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-tree-view with its defaults', async () => {
    const host = await mount('<bx-tree-view></bx-tree-view>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
