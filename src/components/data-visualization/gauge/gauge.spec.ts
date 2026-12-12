import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './gauge.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gauge.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';

describe('gauge', () => {
  it('renders bx-gauge with its defaults', async () => {
    const host = await mount('<bx-gauge></bx-gauge>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('gauge by a person', () => {
  const BANDS = [{ from: 0, to: 70, label: 'On track', tone: 'good' }, { from: 70, to: 100, label: 'Watch', tone: 'caution' }];

  it('reads the current value with the band it is in, then each band with its range, and tells the page once for each move', async () => {
    const host = await mountElement('bx-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'Home']);
    expect(texts).toEqual(['Current value, in the Watch band: 82%', 'On track band: 0% to 70%', 'Watch band: 70% to 100%', 'Current value, in the Watch band: 82%']);
    expect(told[1]).toEqual({ index: 1, label: 'On track band', value: 0 });
  });

  it('reads the current value when the pointer is on the marker, and a band when the pointer is on the band', async () => {
    const host = await mountElement('bx-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    const reading = (): string => textsOf(host, '.bx-chart-tooltip').join('');
    await point(inside(host, '.bx-gauge__marker-ring'), 'pointerenter');
    expect(reading()).toContain('82%');
    await point(allInside(host, '.bx-gauge__band')[0]!, 'pointerenter');
    expect(reading()).toContain('0% to 70%');
  });

  it('moves the reading to the band of the new value, and reads a value in the first band as that band', async () => {
    const host = await mountElement('bx-gauge', { value: 82, min: 0, max: 100, format: 'percent', bands: BANDS });
    Reflect.set(host, 'value', 30);
    await readKeys(host, []);
    const { texts } = await readKeys(host, ['ArrowRight']);
    expect(texts).toEqual(['Current value, in the On track band: 30%']);
    expect(textsOf(host, 'tbody tr')[0]).toBe('Current value30%, On track');
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-gauge__band--active',
    'bx-gauge__key--neutral',
  ],
});
