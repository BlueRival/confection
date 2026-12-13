import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './list-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './list-page.samples.ts';

describe('list-page', () => {
  it('renders cf-list-page with its defaults', async () => {
    const host = await mount('<cf-list-page></cf-list-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading', 'total'],
  classes: ['cf-list-page__count', 'cf-list-page__filter', 'cf-list-page__filter--search'],
});
