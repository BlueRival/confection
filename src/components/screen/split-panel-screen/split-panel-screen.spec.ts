import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './split-panel-screen.tsx';
import './split-panel-trigger.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './split-panel-screen.samples.ts';

const TAGS = ['bx-split-panel-screen', 'bx-split-panel-trigger'];

describe('split-panel-screen', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-split-panel-screen with its defaults', async () => {
    const host = await mount('<bx-split-panel-screen></bx-split-panel-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['loadingLabel'],
  classes: ['bx-split-panel-screen__trigger'],
});
