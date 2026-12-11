import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './status-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-card.samples.ts';

const TAGS = ['bx-status-card'];

describe('status-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-status-card with its defaults', async () => {
    const host = await mount('<bx-status-card></bx-status-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
