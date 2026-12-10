import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './check-your-answers-row.tsx';
import './check-your-answers-section.tsx';
import './check-your-answers.tsx';

const TAGS = ['bx-check-your-answers', 'bx-check-your-answers-row', 'bx-check-your-answers-section'];

describe('check-your-answers', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-check-your-answers with its defaults', async () => {
    const host = await mount('<bx-check-your-answers></bx-check-your-answers>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
