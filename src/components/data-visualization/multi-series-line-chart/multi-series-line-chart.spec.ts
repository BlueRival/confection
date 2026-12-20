import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './multi-series-line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './multi-series-line-chart.samples.ts';
import { present } from '../../../../spec-support/present.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('multi-series-line-chart', () => {
  it('renders cf-multi-series-line-chart with its defaults', async () => {
    const host = await mount('<cf-multi-series-line-chart></cf-multi-series-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const charts = (root: ParentNode, selector: string): Element[] => [...root.querySelectorAll(selector)];

const series = (n: number) => Array.from({ length: n }, (_, i) => ({ key: `s${i}`, label: `Series ${i + 1}` }));

describe('multi-series-line-chart by a person', () => {
  const data = [
    { date: '2026-10-01', values: { s0: 1, s1: 10, s2: 3, s3: 4, s4: 5 } },
    { date: '2026-10-02', values: { s0: 2, s1: 20, s2: 3, s3: 4, s4: 5 } },
  ];

  it('draws up to 4 series in one chart, and more than 4 as one small chart for each series, each named with the series and the title', async () => {
    const one = await drawn('cf-multi-series-line-chart', { label: 'Patched', series: series(4), data }, [600, 300]);
    expect(charts(one, 'cf-line-chart').map((c) => Reflect.get(c, 'label'))).toEqual(['Patched']);
    const many = await drawn('cf-multi-series-line-chart', { label: 'Patched', series: series(5), data }, [600, 300]);
    expect(charts(many, 'cf-line-chart').map((c) => Reflect.get(c, 'label'))).toEqual([
      'Series 1, Patched',
      'Series 2, Patched',
      'Series 3, Patched',
      'Series 4, Patched',
      'Series 5, Patched',
    ]);
    expect(textsOf(many.host as HTMLElement, '[part="title"]')).toEqual(['Series 1', 'Series 2', 'Series 3', 'Series 4', 'Series 5']);
  });

  it('makes the chart that it drew inside itself follow its skeleton flag, also when the flag does not cascade', async () => {
    const root = await drawn('cf-multi-series-line-chart', { label: 'Patched', series: series(2), data }, [600, 300]);
    const [chart] = charts(root, 'cf-line-chart');
    expect(Reflect.get(present(chart), 'skeletonActive')).toBe(false);
    present(root.host).setAttribute('skeleton', 'on');
    await rendered();
    expect(Reflect.get(present(chart), 'skeletonActive')).toBe(true);
  });

  it('gives every small chart the same value range, from the lowest to the highest of all series, unless min and max are set', async () => {
    const root = await drawn('cf-multi-series-line-chart', { label: 'Patched', series: series(5), data }, [600, 300]);
    const ranges = charts(root, 'cf-line-chart').map((c) => [Reflect.get(c, 'min'), Reflect.get(c, 'max')]);
    expect(new Set(ranges.map((r) => r.join())).size).toBe(1);
    expect(ranges[0]?.[1]).toBeGreaterThanOrEqual(20);
    const set = await drawn(
      'cf-multi-series-line-chart',
      { label: 'Patched', series: series(5), data, layout: 'multiples', min: 0, max: 50 },
      [600, 300],
    );
    expect(charts(set, 'cf-line-chart').map((c) => [Reflect.get(c, 'min'), Reflect.get(c, 'max')])[0]).toEqual([0, 50]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['format', 'headingLevel', 'label', 'layout', 'max', 'min', 'summary'],
});
