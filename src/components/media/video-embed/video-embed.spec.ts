import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './video-embed.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './video-embed.samples.ts';

const TAGS = ['bx-video-embed'];

describe('video-embed', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-video-embed with its defaults', async () => {
    const host = await mount('<bx-video-embed></bx-video-embed>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['bx-video-embed__player'],
});
