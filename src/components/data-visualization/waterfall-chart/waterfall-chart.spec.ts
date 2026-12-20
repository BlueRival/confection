import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './waterfall-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './waterfall-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

// The x of the first bar of a chart of 8 steps, the first of them named `first` and the others by long names that turn.
const firstBar = async (first: string): Promise<number> => {
  const data = [first, ...Array.from({ length: 7 }, (_, i) => `Reserved capacity of tier ${i + 2}`)].map((label, i) => ({
    label,
    value: 10 + i,
  }));
  const root = await drawn('cf-waterfall-chart', { data, format: 'number' }, [420, 300]);
  return boxesOf(root, '.cf-waterfall-chart__bar')[0]?.x0 ?? Number.NaN;
};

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

  it('starts the plot further right when the turned name of the first step would reach beyond the left edge of the drawing', async () => {
    expect(await firstBar('Reserved capacity of the archive tier 1')).toBeGreaterThan(await firstBar('Tier 1'));
  });

  it('names only some of the steps when there are too many to name each one, and still draws every bar', async () => {
    const data = Array.from({ length: 40 }, (_, i) => ({ label: `Week ${i + 1}`, value: 5 + (i % 3) }));
    const root = await drawn('cf-waterfall-chart', { data, format: 'number' }, [400, 300]);
    const names = root.querySelectorAll('.cf-chart-axis__category').length;
    expect([boxesOf(root, '.cf-waterfall-chart__bar').length, names > 0, names < 40]).toEqual([40, true, true]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-waterfall-chart__bar--active'],
});
