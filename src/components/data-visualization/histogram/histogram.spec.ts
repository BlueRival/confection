import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './histogram.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './histogram.samples.ts';

describe('histogram', () => {
  it('renders bx-histogram with its defaults', async () => {
    const host = await mount('<bx-histogram></bx-histogram>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: ['bx-histogram__bar--active', 'bx-histogram__bar--s4', 'bx-histogram__bar--s6', 'bx-histogram__bar--s7', 'bx-histogram__bar--s8',
  ],
});
