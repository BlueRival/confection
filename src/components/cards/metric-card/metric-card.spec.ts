import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './metric-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './metric-card.samples.ts';

describe('metric-card', () => {
  it('renders cf-metric-card with its defaults', async () => {
    const host = await mount('<cf-metric-card></cf-metric-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-metric-card__area', 'cf-metric-card__line'],
});
