import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './video-embed.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './video-embed.samples.ts';

describe('video-embed', () => {
  it('renders cf-video-embed with its defaults', async () => {
    const host = await mount('<cf-video-embed></cf-video-embed>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['cf-video-embed__player'],
});
