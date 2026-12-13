import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './metric-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './metric-card.samples.ts';

describe('metric-card', () => {
  it('renders bx-metric-card with its defaults', async () => {
    const host = await mount('<bx-metric-card></bx-metric-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-metric-card__area', 'bx-metric-card__line'],
});
