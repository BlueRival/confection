import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './status-strip.samples.ts';

describe('status-strip', () => {
  it('renders bx-status-strip with its defaults', async () => {
    const host = await mount('<bx-status-strip></bx-status-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays' });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['bx-status-strip', 'bx-status-strip__active'],
});
