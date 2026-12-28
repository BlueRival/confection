import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './chart-layout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-layout.samples.ts';

describe('chart-layout', () => {
  it('renders cf-chart-layout with its defaults', async () => {
    const host = await mount('<cf-chart-layout></cf-chart-layout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-chart-layout__placeholder'],
});
