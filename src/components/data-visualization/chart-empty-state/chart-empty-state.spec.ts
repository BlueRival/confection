import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './chart-empty-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-empty-state.samples.ts';

describe('chart-empty-state', () => {
  it('renders cf-chart-empty-state with its defaults', async () => {
    const host = await mount('<cf-chart-empty-state></cf-chart-empty-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
