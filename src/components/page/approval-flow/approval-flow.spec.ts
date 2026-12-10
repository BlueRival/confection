import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './approval-flow.tsx';
import './approval-stage.tsx';

const TAGS = ['bx-approval-flow', 'bx-approval-stage'];

describe('approval-flow', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-approval-flow with its defaults', async () => {
    const host = await mount('<bx-approval-flow></bx-approval-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
