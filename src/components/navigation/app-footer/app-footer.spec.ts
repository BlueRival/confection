import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './app-footer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './app-footer.samples.ts';

const TAGS = ['bx-app-footer'];

describe('app-footer', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-app-footer with its defaults', async () => {
    const host = await mount('<bx-app-footer></bx-app-footer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['logo'],
  settings: ['variant'],
  classes: ['bx-app-footer__logo'],
});
