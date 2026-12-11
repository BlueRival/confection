import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './exit-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './exit-this-page.samples.ts';

const TAGS = ['bx-exit-this-page'];

describe('exit-this-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-exit-this-page with its defaults', async () => {
    const host = await mount('<bx-exit-this-page></bx-exit-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
