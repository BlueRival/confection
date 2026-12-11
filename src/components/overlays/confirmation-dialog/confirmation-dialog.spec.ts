import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './confirmation-dialog.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confirmation-dialog.samples.ts';

const TAGS = ['bx-confirmation-dialog'];

describe('confirmation-dialog', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-confirmation-dialog with its defaults', async () => {
    const host = await mount('<bx-confirmation-dialog></bx-confirmation-dialog>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['cancel-button', 'confirm-button', 'confirm-text', 'message'],
  settings: ['heading', 'variant'],
  classes: [
    'bx-confirmation-dialog__confirm-text', 'bx-confirmation-dialog__content', 'bx-confirmation-dialog__icon', 'bx-confirmation-dialog__message',
    'bx-confirmation-dialog__summary',
  ],
});
