import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './legend.samples.ts';

describe('legend', () => {
  it('renders cf-legend with its defaults', async () => {
    const host = await mount('<cf-legend></cf-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-legend__swatch--5', 'cf-legend__swatch--6', 'cf-legend__swatch--7', 'cf-legend__swatch--8'],
});
