import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './settings-actions.tsx';
import './settings-row.tsx';
import './settings-screen.tsx';
import './settings-section.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './settings-screen.samples.ts';

const TAGS = ['bx-settings-screen', 'bx-settings-actions', 'bx-settings-row', 'bx-settings-section'];

describe('settings-screen', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-settings-screen with its defaults', async () => {
    const host = await mount('<bx-settings-screen></bx-settings-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['group'],
  classes: [
    'bx-settings-screen__description', 'bx-settings-screen__footer', 'bx-settings-screen__group', 'bx-settings-screen__heading',
    'bx-settings-screen__row', 'bx-settings-screen__row-text', 'bx-settings-screen__row-title', 'bx-settings-screen__section',
    'bx-settings-screen__section--irreversible', 'bx-settings-screen__section-header', 'bx-settings-screen__status',
    'bx-settings-screen__status--block', 'bx-settings-screen__status--saved', 'bx-settings-screen__status-icon',
  ],
});
