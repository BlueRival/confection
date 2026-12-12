import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './sign-in-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sign-in-page.samples.ts';

describe('sign-in-page', () => {
  it('renders bx-sign-in-page with its defaults', async () => {
    const host = await mount('<bx-sign-in-page></bx-sign-in-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skip-link'],
  settings: ['redirectingText', 'skipLabel'],
});
