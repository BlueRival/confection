import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './copy-to-clipboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './copy-to-clipboard.samples.ts';

const TAGS = ['bx-copy-to-clipboard'];

describe('copy-to-clipboard', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-copy-to-clipboard with its defaults', async () => {
    const host = await mount('<bx-copy-to-clipboard></bx-copy-to-clipboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['duration', 'size', 'state', 'target', 'value'],
  classes: ['bx-copy-to-clipboard--lg', 'bx-copy-to-clipboard__button--failed'],
});
