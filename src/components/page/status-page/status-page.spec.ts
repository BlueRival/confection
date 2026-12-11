import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './status-notice.tsx';
import './status-page.tsx';
import './status-service.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-page.samples.ts';

const TAGS = ['bx-status-page', 'bx-status-notice', 'bx-status-service'];

describe('status-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-status-page with its defaults', async () => {
    const host = await mount('<bx-status-page></bx-status-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['bx-status-page__overall--warning'],
});
