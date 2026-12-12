import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './card.samples.ts';

describe('card', () => {
  it('renders bx-card with its defaults', async () => {
    const host = await mount('<bx-card></bx-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-card--subtle'],
});
