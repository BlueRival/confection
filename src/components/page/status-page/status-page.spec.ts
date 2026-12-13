import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-notice.tsx';
import './status-page.tsx';
import './status-service.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-page.samples.ts';

describe('status-page', () => {
  it('renders cf-status-page with its defaults', async () => {
    const host = await mount('<cf-status-page></cf-status-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['cf-status-page__overall--warning'],
});
