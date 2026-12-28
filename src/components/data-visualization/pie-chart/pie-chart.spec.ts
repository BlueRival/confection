import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { samples } from './pie-chart.samples.ts';
import './pie-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement, mountSample } from '../../../../spec-support/mount-sample.ts';
import { present } from '../../../../spec-support/present.ts';
import { allInside, inside, point } from '../../../../spec-support/user.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';

describe('pie-chart', () => {
  it('renders cf-pie-chart with its defaults', async () => {
    const host = await mount('<cf-pie-chart></cf-pie-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

const data = [30, 20, 15, 12, 10, 8, 5].map((value, i) => ({ label: `Part ${i + 1}`, value }));

const legendNames = async (donut: boolean): Promise<(string | null)[]> =>
  [...(await drawChart('cf-pie-chart', { donut, data })).querySelectorAll('.cf-legend__label')].map((name) => name.textContent);

const plotName = async (donut: boolean): Promise<string> =>
  (await drawChart('cf-pie-chart', { donut, data })).querySelector('[part="plot"]')?.getAttribute('aria-label') ?? '';

describe('a pie chart as a ring', () => {
  it('shows the total and its label in the middle and no share on the parts, and a circle the other way round', async () => {
    const ring = await drawChart('cf-pie-chart', { donut: true, centerLabel: 'Findings', data });
    expect([ring.querySelector('.cf-pie-chart__total')?.textContent, ring.querySelector('.cf-pie-chart__center-label')?.textContent]).toEqual([
      '100',
      'Findings',
    ]);
    expect(ring.querySelectorAll('.cf-pie-chart__label')).toHaveLength(0);
    const circle = await drawChart('cf-pie-chart', { data });
    expect(circle.querySelector('.cf-pie-chart__total')).toBeNull();
    expect(circle.querySelectorAll('.cf-pie-chart__label').length).toBeGreaterThan(0);
  });

  it('keeps 6 parts before "Other", and a circle keeps 4', async () => {
    expect(await legendNames(true)).toEqual(['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5', 'Part 6', 'Other']);
    expect(await legendNames(false)).toEqual(['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Other']);
  });

  it('is named as what it is', async () => {
    expect([await plotName(true), await plotName(false)]).toEqual([expect.stringContaining('Donut chart'), expect.stringContaining('Pie chart')]);
  });

  it('draws no ring segment for a part that is too thin to show beside the gap, and still lists it in the legend', async () => {
    const host = await mountElement('cf-pie-chart', {
      donut: true,
      label: 'Findings by project',
      data: [
        { label: 'Orders', value: 100000 },
        { label: 'Archive', value: 1 },
      ],
    });
    expect([allInside(host, '.cf-pie-chart__segment').length, allInside(host, '.cf-pie-chart__item').length]).toEqual([1, 2]);
  });

  it('marks the part whose entry in the legend is under the pointer, until the pointer leaves the legend', async () => {
    const host = await mountSample(present(samples[1]));
    const marked = (): number[] =>
      allInside(host, '.cf-pie-chart__item').flatMap((item, i) => (item.classList.contains('cf-pie-chart__item--active') ? [i] : []));
    await point(present(allInside(host, '.cf-pie-chart__item')[1]), 'pointerenter');
    expect([marked(), allInside(host, '.cf-pie-chart__segment--active').length]).toEqual([[1], 1]);
    await point(inside(host, '.cf-legend'), 'pointerleave');
    expect([marked(), allInside(host, '.cf-pie-chart__segment--active').length]).toEqual([[], 0]);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of cf-pie-chart', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-pie-chart', samples[2]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-pie-chart__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'pie-chart.css'), 'cf-pie-chart__label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['centerLabel'],
  classes: [
    'cf-pie-chart__label--s5',
    'cf-pie-chart__label--s6',
    'cf-pie-chart__label--s7',
    'cf-pie-chart__label--s8',
    'cf-pie-chart__item--active',
    'cf-pie-chart__segment--active',
  ],
});
