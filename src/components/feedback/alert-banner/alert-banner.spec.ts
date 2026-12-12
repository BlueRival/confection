import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './alert-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './alert-banner.samples.ts';

describe('alert-banner', () => {
  it('renders bx-alert-banner with its defaults', async () => {
    const host = await mount('<bx-alert-banner></bx-alert-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-alert-banner--emergency', 'bx-alert-banner--success'],
});
