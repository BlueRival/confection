import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './detail-panel.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './detail-panel.samples.ts';

const TAGS = ['bx-detail-panel'];

describe('detail-panel', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-detail-panel with its defaults', async () => {
    const host = await mount('<bx-detail-panel></bx-detail-panel>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
