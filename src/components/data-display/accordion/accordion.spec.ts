import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './accordion-item.tsx';
import './accordion.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './accordion.samples.ts';

describe('accordion', () => {
  it('renders bx-accordion with its defaults', async () => {
    const host = await mount('<bx-accordion></bx-accordion>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['headingLevel', 'single'],
  classes: [
    'bx-accordion__clip', 'bx-accordion__content', 'bx-accordion__heading', 'bx-accordion__item', 'bx-accordion__item--open',
    'bx-accordion__panel--collapsible', 'bx-accordion__panel--open', 'bx-accordion__title', 'bx-accordion__trigger',
  ],
});
