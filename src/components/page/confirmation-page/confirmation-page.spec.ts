import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confirmation-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confirmation-page.samples.ts';

describe('confirmation-page', () => {
  it('renders bx-confirmation-page with its defaults', async () => {
    const host = await mount('<bx-confirmation-page></bx-confirmation-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner', 'footer', 'header', 'skip-link'],
  slots: ['banner', 'footer', 'header'],
});
