import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './chart-page-item.tsx';
import './chart-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-page.samples.ts';

describe('chart-page', () => {
  it('renders bx-chart-page with its defaults', async () => {
    const host = await mount('<bx-chart-page></bx-chart-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading', 'lead'],
});
