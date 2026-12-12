import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './section-landing-card.tsx';
import './section-landing-group.tsx';
import './section-landing-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './section-landing-page.samples.ts';

describe('section-landing-page', () => {
  it('renders bx-section-landing-page with its defaults', async () => {
    const host = await mount('<bx-section-landing-page></bx-section-landing-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
