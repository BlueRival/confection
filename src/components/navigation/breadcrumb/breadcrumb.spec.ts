import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './breadcrumb-item.tsx';
import './breadcrumb.tsx';

const TAGS = ['bx-breadcrumb', 'bx-breadcrumb-item'];

describe('breadcrumb', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-breadcrumb with its defaults', async () => {
    const host = await mount('<bx-breadcrumb></bx-breadcrumb>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
