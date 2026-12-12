import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './form-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-page.samples.ts';

describe('form-page', () => {
  it('renders bx-form-page with its defaults', async () => {
    const host = await mount('<bx-form-page></bx-form-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['asideHeading'],
  classes: ['bx-form-page__action', 'bx-form-page__aside-list'],
});
