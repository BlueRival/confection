import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './access-explainer-page.tsx';
import './access-explainer-section.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './access-explainer-page.samples.ts';

describe('access-explainer-page', () => {
  it('renders cf-access-explainer-page with its defaults', async () => {
    const host = await mount('<cf-access-explainer-page></cf-access-explainer-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: [
    'cf-access-explainer-page__limits',
    'cf-access-explainer-page__step-action',
    'cf-access-explainer-page__step-detail',
    'cf-access-explainer-page__step-meta',
    'cf-access-explainer-page__steps',
    'cf-access-explainer-page__system',
    'cf-access-explainer-page__system-link',
    'cf-access-explainer-page__systems',
    'cf-access-explainer-page__text',
  ],
});
