import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './error-page-help-item.tsx';
import './error-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-page.samples.ts';

describe('error-page', () => {
  it('renders cf-error-page with its defaults', async () => {
    const host = await mount('<cf-error-page></cf-error-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['time'],
});
