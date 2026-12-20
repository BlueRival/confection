import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './donut-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement, mountSample } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, point } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './donut-chart.samples.ts';

describe('donut-chart', () => {
  it('renders cf-donut-chart with its defaults', async () => {
    const host = await mount('<cf-donut-chart></cf-donut-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);

  it('draws no ring segment for a part that is too thin to show beside the gap, and still lists it in the legend', async () => {
    const host = await mountElement('cf-donut-chart', {
      label: 'Findings by project',
      data: [
        { label: 'Orders', value: 100000 },
        { label: 'Archive', value: 1 },
      ],
    });
    expect([allInside(host, '.cf-donut-chart__segment').length, allInside(host, '.cf-donut-chart__item').length]).toEqual([1, 2]);
  });

  it('marks the part whose entry in the legend is under the pointer, until the pointer leaves the legend', async () => {
    const host = await mountSample(present(samples[0]));
    const marked = (): number[] =>
      allInside(host, '.cf-donut-chart__item').flatMap((item, i) => (item.classList.contains('cf-donut-chart__item--active') ? [i] : []));
    await point(present(allInside(host, '.cf-donut-chart__item')[1]), 'pointerenter');
    expect([marked(), allInside(host, '.cf-donut-chart__segment--active').length]).toEqual([[1], 1]);
    await point(inside(host, '.cf-legend'), 'pointerleave');
    expect([marked(), allInside(host, '.cf-donut-chart__segment--active').length]).toEqual([[], 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-donut-chart__item--active', 'cf-donut-chart__segment--active', 'cf-donut-chart__segment--s7', 'cf-donut-chart__segment--s8'],
});
