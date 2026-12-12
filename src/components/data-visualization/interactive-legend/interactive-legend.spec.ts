import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './interactive-legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './interactive-legend.samples.ts';

describe('interactive-legend', () => {
  it('renders bx-interactive-legend with its defaults', async () => {
    const host = await mount('<bx-interactive-legend></bx-interactive-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['minVisible'],
  classes: [
    'bx-interactive-legend__swatch--5', 'bx-interactive-legend__swatch--6', 'bx-interactive-legend__swatch--7', 'bx-interactive-legend__swatch--8',
  ],
});
