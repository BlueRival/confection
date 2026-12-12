import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './error-page-help-item.tsx';
import './error-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-page.samples.ts';

describe('error-page', () => {
  it('renders bx-error-page with its defaults', async () => {
    const host = await mount('<bx-error-page></bx-error-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['time'],
});
