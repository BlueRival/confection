import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './list-and-detail-item.tsx';
import './list-and-detail.tsx';

const TAGS = ['bx-list-and-detail', 'bx-list-and-detail-item'];

describe('list-and-detail', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-list-and-detail with its defaults', async () => {
    const host = await mount('<bx-list-and-detail></bx-list-and-detail>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
