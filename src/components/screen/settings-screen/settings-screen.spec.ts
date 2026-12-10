import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './settings-actions.tsx';
import './settings-row.tsx';
import './settings-screen.tsx';
import './settings-section.tsx';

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
