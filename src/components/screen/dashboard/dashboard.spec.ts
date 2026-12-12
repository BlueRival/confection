import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './dashboard-card.tsx';
import './dashboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './dashboard.samples.ts';

describe('dashboard', () => {
  it('renders bx-dashboard with its defaults', async () => {
    const host = await mount('<bx-dashboard></bx-dashboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['controls'],
  settings: ['eyebrow', 'heading'],
  classes: [
    'bx-dashboard__body', 'bx-dashboard__card', 'bx-dashboard__card-footer', 'bx-dashboard__card-header', 'bx-dashboard__content',
    'bx-dashboard__controls', 'bx-dashboard__message',
  ],
});
