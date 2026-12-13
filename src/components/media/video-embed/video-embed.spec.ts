import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './video-embed.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './video-embed.samples.ts';

describe('video-embed', () => {
  it('renders bx-video-embed with its defaults', async () => {
    const host = await mount('<bx-video-embed></bx-video-embed>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['bx-video-embed__player'],
});
