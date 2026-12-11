import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './feedback-widget.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './feedback-widget.samples.ts';

const TAGS = ['bx-feedback-widget'];

describe('feedback-widget', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-feedback-widget with its defaults', async () => {
    const host = await mount('<bx-feedback-widget></bx-feedback-widget>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['thanks'],
  settings: ['answer', 'commentOn', 'maxlength', 'state'],
  classes: ['bx-feedback-widget--sent', 'bx-feedback-widget__thanks', 'bx-feedback-widget__thanks-icon'],
});
