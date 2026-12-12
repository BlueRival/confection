import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './link-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link-card.samples.ts';

describe('link-card', () => {
  it('renders bx-link-card with its defaults', async () => {
    const host = await mount('<bx-link-card></bx-link-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
