import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './incident-communication.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './incident-communication.samples.ts';

const TAGS = ['bx-incident-communication'];

describe('incident-communication', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-incident-communication with its defaults', async () => {
    const host = await mount('<bx-incident-communication></bx-incident-communication>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
