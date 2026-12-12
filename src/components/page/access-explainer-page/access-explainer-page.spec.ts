import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './access-explainer-page.tsx';
import './access-explainer-section.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './access-explainer-page.samples.ts';

describe('access-explainer-page', () => {
  it('renders bx-access-explainer-page with its defaults', async () => {
    const host = await mount('<bx-access-explainer-page></bx-access-explainer-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: [
    'bx-access-explainer-page__limits', 'bx-access-explainer-page__step-action', 'bx-access-explainer-page__step-detail',
    'bx-access-explainer-page__step-meta', 'bx-access-explainer-page__steps', 'bx-access-explainer-page__system',
    'bx-access-explainer-page__system-link', 'bx-access-explainer-page__systems', 'bx-access-explainer-page__text',
  ],
});
