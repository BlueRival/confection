import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './tabs-panel.tsx';
import './tabs.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tabs.samples.ts';

describe('tabs', () => {
  it('renders bx-tabs with its defaults', async () => {
    const host = await mount('<bx-tabs></bx-tabs>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-tabs__list--fade-end', 'bx-tabs__list--fade-start', 'bx-tabs__panel', 'bx-tabs__panel--contained'],
});
