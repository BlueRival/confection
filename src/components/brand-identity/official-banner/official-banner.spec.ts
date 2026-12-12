import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './official-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './official-banner.samples.ts';

describe('official-banner', () => {
  it('renders bx-official-banner with its defaults', async () => {
    const host = await mount('<bx-official-banner></bx-official-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
