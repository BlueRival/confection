import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './summary-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './summary-card.samples.ts';

describe('summary-card', () => {
  it('renders bx-summary-card with its defaults', async () => {
    const host = await mount('<bx-summary-card></bx-summary-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skeleton'],
  settings: ['skeletonRows'],
});
