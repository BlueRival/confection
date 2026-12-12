import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confirmation-dialog.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confirmation-dialog.samples.ts';

describe('confirmation-dialog', () => {
  it('renders bx-confirmation-dialog with its defaults', async () => {
    const host = await mount('<bx-confirmation-dialog></bx-confirmation-dialog>');
    expect(host.classList.contains('hydrated')).toBe(true);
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
