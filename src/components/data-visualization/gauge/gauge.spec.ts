import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './gauge.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gauge.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('gauge', () => {
  it('renders cf-gauge with its defaults', async () => {
    const host = await mount('<cf-gauge></cf-gauge>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('gauge by a person', () => {
  const BANDS = [
    { from: 0, to: 70, label: 'On track', tone: 'good' },
    { from: 70, to: 100, label: 'Watch', tone: 'caution' },
  ];

  it('reads the current value with the band it is in, then each band with its range, and tells the page once for each move', async () => {
    const host = await mountElement('cf-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'Home']);
    expect(texts).toEqual([
      'Current value, in the Watch band: 82%',
      'On track band: 0% to 70%',
      'Watch band: 70% to 100%',
      'Current value, in the Watch band: 82%',
    ]);
    expect(told[1]).toEqual({ index: 1, label: 'On track band', value: 0 });
  });

  it('reads the current value when the pointer is on the marker, and a band when the pointer is on the band', async () => {
    const host = await mountElement('cf-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    const reading = (): string => textsOf(host, '.cf-chart-tooltip').join('');
    await point(inside(host, '.cf-gauge__marker-ring'), 'pointerenter');
    expect(reading()).toContain('82%');
    await point(present(allInside(host, '.cf-gauge__band')[0]), 'pointerenter');
    expect(reading()).toContain('0% to 70%');
  });

  it('moves the reading to the band of the new value, and reads a value in the first band as that band', async () => {
    const host = await mountElement('cf-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    Reflect.set(host, 'value', 30);
    await readKeys(host, []);
    const { texts } = await readKeys(host, ['ArrowRight']);
    expect(texts).toEqual(['Current value, in the On track band: 30%']);
    expect(textsOf(host, 'tbody tr')[0]).toBe('Current value30%, On track');
  });

  it('reads the value and then the whole range, and names no band, when it has no bands', async () => {
    const host = await mountElement('cf-gauge', { value: 30, min: 0, max: 100, format: 'percent' });
    expect((await readKeys(host, ['ArrowRight', 'ArrowRight'])).texts).toEqual(['Current value: 30%', 'Range: 0% to 100%']);
    expect(textsOf(host, 'tbody tr')).toEqual(['Current value30%', 'Range0% to 100%']);
    expect(allInside(host, '.cf-gauge__band-name')).toEqual([]);
  });

  it('writes the edges of the bands beside the dial: to the left on the left side, to the right on the right side, and in the middle at the top and at the ends', async () => {
    const bands = [0, 20, 50, 80].map((from, i) => ({ from, to: [20, 50, 80, 100][i], label: `Band ${i}`, tone: 'neutral' }));
    const host = await mountElement('cf-gauge', { value: 30, min: 0, max: 100, format: 'percent', bands });
    expect(allInside(host, '.cf-chart-axis__tick').map((text) => [text.textContent, text.getAttribute('text-anchor')])).toEqual([
      ['0%', 'middle'],
      ['20%', 'end'],
      ['50%', 'middle'],
      ['80%', 'start'],
      ['100%', 'middle'],
    ]);
  });
});

describe('gauge when its bands change under the reader', () => {
  it('reads nothing and shows no tooltip when the band the reader was on is gone', async () => {
    const bands = [
      { from: 0, to: 70, label: 'On track', tone: 'good' },
      { from: 70, to: 100, label: 'Watch', tone: 'caution' },
    ];
    const host = await mountElement('cf-gauge', { value: 82, min: 0, max: 100, bands });
    const { texts } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts.at(-1)).toBe('Watch band: 70 to 100');
    Reflect.set(host, 'bands', bands.slice(0, 1));
    await rendered();
    expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    expect(allInside(host, '.cf-gauge__band')).toHaveLength(1);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-gauge__band--active', 'cf-gauge__key--neutral'],
});
