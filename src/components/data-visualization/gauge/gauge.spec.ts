import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './gauge.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gauge.samples.ts';

describe('gauge', () => {
  it('renders bx-gauge with its defaults', async () => {
    const host = await mount('<bx-gauge></bx-gauge>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-gauge__band--active',
    'bx-gauge__key--neutral',
  ],
});
