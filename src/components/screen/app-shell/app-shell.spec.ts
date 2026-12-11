import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './app-shell.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './app-shell.samples.ts';

const TAGS = ['bx-app-shell'];

describe('app-shell', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-app-shell with its defaults', async () => {
    const host = await mount('<bx-app-shell></bx-app-shell>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner'],
  slots: ['banner'],
  settings: ['density', 'paneLabel'],
  classes: ['bx-app-shell__actions', 'bx-app-shell__page-header', 'bx-app-shell__titles'],
});
