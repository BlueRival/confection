import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './previous-and-next-pager.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './previous-and-next-pager.samples.ts';

const TAGS = ['bx-previous-and-next-pager'];

describe('previous-and-next-pager', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-previous-and-next-pager with its defaults', async () => {
    const host = await mount('<bx-previous-and-next-pager></bx-previous-and-next-pager>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
