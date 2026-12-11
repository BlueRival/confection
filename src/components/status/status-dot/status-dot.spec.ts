import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './status-dot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-dot.samples.ts';

const TAGS = ['bx-status-dot'];

describe('status-dot', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-status-dot with its defaults', async () => {
    const host = await mount('<bx-status-dot></bx-status-dot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-status-dot--info'],
});
