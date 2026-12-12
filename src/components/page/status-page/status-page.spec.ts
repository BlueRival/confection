import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-notice.tsx';
import './status-page.tsx';
import './status-service.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-page.samples.ts';

describe('status-page', () => {
  it('renders bx-status-page with its defaults', async () => {
    const host = await mount('<bx-status-page></bx-status-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['bx-status-page__overall--warning'],
});
