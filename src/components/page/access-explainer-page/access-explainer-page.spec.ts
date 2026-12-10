import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './access-explainer-page.tsx';
import './access-explainer-section.tsx';

const TAGS = ['bx-access-explainer-page', 'bx-access-explainer-section'];

describe('access-explainer-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-access-explainer-page with its defaults', async () => {
    const host = await mount('<bx-access-explainer-page></bx-access-explainer-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
