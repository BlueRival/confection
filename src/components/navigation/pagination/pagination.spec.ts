import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './pagination.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './pagination.samples.ts';

const TAGS = ['bx-pagination'];

describe('pagination', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-pagination with its defaults', async () => {
    const host = await mount('<bx-pagination></bx-pagination>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['current', 'noun', 'pageSize', 'pageSizeOptions', 'pages', 'totalItems'],
});
