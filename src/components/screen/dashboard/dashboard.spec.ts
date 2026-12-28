import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './dashboard-card.tsx';
import './dashboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './dashboard.samples.ts';

describe('dashboard', () => {
  it('renders cf-dashboard with its defaults', async () => {
    const host = await mount('<cf-dashboard></cf-dashboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading'],
  classes: [
    'cf-dashboard__body',
    'cf-dashboard__card',
    'cf-dashboard__card-footer',
    'cf-dashboard__card-header',
    'cf-dashboard__content',
    'cf-dashboard__link',
    'cf-dashboard__link-icon',
    'cf-dashboard__message',
  ],
});
