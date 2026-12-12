import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './histogram.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './histogram.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('histogram', () => {
  it('renders bx-histogram with its defaults', async () => {
    const host = await mount('<bx-histogram></bx-histogram>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('histogram by a person', () => {
  const SETTINGS = { data: [1, 2, 2, 3, 3, 3, 9], binWidth: 2, min: 0, max: 10, format: 'number' };

  it('reads each range with its count, an empty range as 0, and tells the page the range once for each move', async () => {
    const host = await mountElement('bx-histogram', SETTINGS);
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'Home']);
    expect(texts).toEqual(['Count, 0 to 2: 1', 'Count, 2 to 4: 5', 'Count, 4 to 6: 0', 'Count, 8 to 10: 1', 'Count, 0 to 2: 1']);
    expect(told[1]).toEqual({ index: 1, from: 2, to: 4, count: 5 });
  });

  it('draws bars as tall as their counts: 5 against 1 is 5 times taller, and an empty range has no bar', async () => {
    const root = await drawn('bx-histogram', SETTINGS, [600, 300]);
    const [first, second, empty, , last] = boxesOf(root, '.bx-histogram__bar');
    expect(second?.height).toBeCloseTo(5 * (first?.height ?? 0), 3);
    expect(last?.height).toBeCloseTo(first?.height ?? 0, 3);
    expect(empty).toBeNull();
    expect(first?.y1).toBeCloseTo(second?.y1 ?? 0, 3);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: ['bx-histogram__bar--active', 'bx-histogram__bar--s4', 'bx-histogram__bar--s6', 'bx-histogram__bar--s7', 'bx-histogram__bar--s8',
  ],
});
