import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './form-step.tsx';
import './multi-step-form.tsx';

const TAGS = ['bx-multi-step-form', 'bx-form-step'];

describe('multi-step-form', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-multi-step-form with its defaults', async () => {
    const host = await mount('<bx-multi-step-form></bx-multi-step-form>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
