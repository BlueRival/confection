import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './waterfall-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './waterfall-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('waterfall-chart', () => {
  it('renders cf-waterfall-chart with its defaults', async () => {
    const host = await mount('<cf-waterfall-chart></cf-waterfall-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('waterfall-chart by a person', () => {
  const DATA = [
    { label: 'Start', value: 100, total: true },
    { label: 'Up', value: 50 },
    { label: 'Down', value: -30 },
    { label: 'End', total: true },
  ];

  it('reads each step with its change and running total, and tells the page the change and the total once for each move', async () => {
    const host = await mountElement('cf-waterfall-chart', { data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'Home']);
    expect(texts).toEqual([
      'Start, total: 100',
      'Up, increase. Running total 150: +50',
      'Down, decrease. Running total 120: -30',
      'End, total: 120',
      'Start, total: 100',
    ]);
    expect(told[2]).toEqual({ index: 2, label: 'Down', value: -30, total: 120 });
  });

  it('draws bars in proportion, each step starting where the one before ended, and the final total at 100 + 50 - 30', async () => {
    const root = await drawn('cf-waterfall-chart', { data: DATA, format: 'number' }, [600, 300]);
    const [start, up, down, end] = boxesOf(root, '.cf-waterfall-chart__bar');
    const unit = (start?.height ?? 0) / 100;
    expect(up?.height).toBeCloseTo(50 * unit, 3);
    expect(down?.height).toBeCloseTo(30 * unit, 3);
    expect(end?.height).toBeCloseTo(120 * unit, 3);
    expect(up?.y1).toBeCloseTo(start?.y0 ?? 0, 3);
    expect(down?.y0).toBeCloseTo(up?.y0 ?? 0, 3);
    expect(end?.y0).toBeCloseTo(down?.y1 ?? 0, 3);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-waterfall-chart__bar--active'],
});
