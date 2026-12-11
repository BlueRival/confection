import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './detail-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './detail-page.samples.ts';

const TAGS = ['bx-detail-page'];

describe('detail-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-detail-page with its defaults', async () => {
    const host = await mount('<bx-detail-page></bx-detail-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['tab'],
  classes: [
    'bx-detail-page__activity', 'bx-detail-page__activity-item', 'bx-detail-page__activity-text', 'bx-detail-page__activity-time',
    'bx-detail-page__columns', 'bx-detail-page__panel', 'bx-detail-page__panel-header', 'bx-detail-page__sections',
  ],
});
