import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './meter-and-progress-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './meter-and-progress-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('meter-and-progress-chart', () => {
  it('renders bx-meter-and-progress-chart with its defaults', async () => {
    const host = await mount('<bx-meter-and-progress-chart></bx-meter-and-progress-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('meter-and-progress-chart by a person', () => {
  const DATA = [{ label: 'One', value: 50, target: 80 }, { label: 'Two', value: 0, target: 10 }, { label: 'Three', value: 100, target: 40 }];

  it('reads each meter with its target and how far it is from it, a zero value too, and tells the page once for each move', async () => {
    const host = await mountElement('bx-meter-and-progress-chart', { data: DATA, max: 100, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['One, target 80, 30 below target: 50', 'Two, target 10, 10 below target: 0', 'Three, target 40, 60 above target: 100', 'Two, target 10, 10 below target: 0']);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1]);
  });

  it('says "No target" for a meter with none, in the reading and in the table, and never a target of 0', async () => {
    const host = await mountElement('bx-meter-and-progress-chart', { data: [{ label: 'One', value: 50 }], max: 100, format: 'number' });
    const { texts } = await readKeys(host, ['ArrowRight']);
    expect(texts).toEqual(['One, no target: 50']);
    expect(textsOf(host, 'tbody tr')).toEqual(['One50No targetNo target']);
  });

  it('fills each track in proportion to its value: 100 twice as long as 50, and 0 has no fill', async () => {
    const root = await drawn('bx-meter-and-progress-chart', { data: DATA, max: 100, format: 'number' }, [600, 300]);
    const [fifty, zero, full] = boxesOf(root, '.bx-meter-and-progress-chart__fill');
    const [track] = boxesOf(root, '.bx-meter-and-progress-chart__track');
    expect(full?.width).toBeCloseTo(2 * (fifty?.width ?? 0), 3);
    expect(full?.width).toBeCloseTo(track?.width ?? 0, 3);
    expect(zero).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-meter-and-progress-chart__fill--active', 'bx-meter-and-progress-chart__fill--s4', 'bx-meter-and-progress-chart__fill--s5',
    'bx-meter-and-progress-chart__fill--s6', 'bx-meter-and-progress-chart__fill--s7', 'bx-meter-and-progress-chart__fill--s8',
    'bx-meter-and-progress-chart__track--s4', 'bx-meter-and-progress-chart__track--s5', 'bx-meter-and-progress-chart__track--s6',
    'bx-meter-and-progress-chart__track--s7', 'bx-meter-and-progress-chart__track--s8',
  ],
});
