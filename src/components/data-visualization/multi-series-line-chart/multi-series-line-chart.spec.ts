import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './multi-series-line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './multi-series-line-chart.samples.ts';

describe('multi-series-line-chart', () => {
  it('renders bx-multi-series-line-chart with its defaults', async () => {
    const host = await mount('<bx-multi-series-line-chart></bx-multi-series-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['format', 'headingLevel', 'label', 'layout', 'max', 'min', 'summary'],
});
