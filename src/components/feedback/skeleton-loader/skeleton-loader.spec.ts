import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './skeleton-loader.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skeleton-loader.samples.ts';

const TAGS = ['bx-skeleton-loader'];

describe('skeleton-loader', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-skeleton-loader with its defaults', async () => {
    const host = await mount('<bx-skeleton-loader></bx-skeleton-loader>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['block', 'circle', 'content'],
  slots: [''],
  settings: ['label', 'loadedLabel', 'preset'],
  classes: ['bx-skeleton-loader__card', 'bx-skeleton-loader__layout--rows', 'bx-skeleton-loader__lines'],
});
