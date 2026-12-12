import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './chart-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-card.samples.ts';

describe('chart-card', () => {
  it('renders bx-chart-card with its defaults', async () => {
    const host = await mount('<bx-chart-card></bx-chart-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-chart-card__placeholder'],
});
