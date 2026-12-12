import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './legend.samples.ts';

describe('legend', () => {
  it('renders bx-legend with its defaults', async () => {
    const host = await mount('<bx-legend></bx-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['layout', 'shape'],
  classes: ['bx-legend__swatch--5', 'bx-legend__swatch--6', 'bx-legend__swatch--7', 'bx-legend__swatch--8'],
});
