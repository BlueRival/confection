import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './key-insight-box.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './key-insight-box.samples.ts';

const TAGS = ['bx-key-insight-box'];

describe('key-insight-box', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-key-insight-box with its defaults', async () => {
    const host = await mount('<bx-key-insight-box></bx-key-insight-box>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
