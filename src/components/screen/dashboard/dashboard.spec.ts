import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './dashboard-card.tsx';
import './dashboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './dashboard.samples.ts';

const TAGS = ['bx-dashboard', 'bx-dashboard-card'];

describe('dashboard', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-dashboard with its defaults', async () => {
    const host = await mount('<bx-dashboard></bx-dashboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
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
