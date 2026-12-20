import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './confirmation-dialog.tsx';
import { confirmDialog } from '../../../shared/confirmation-dialog/confirmation-dialog.helpers.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, enter, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './confirmation-dialog.samples.ts';

interface ConfirmHost extends HTMLElement {
  open: boolean;
  show(): Promise<void>;
  close(): Promise<void>;
}

// An open dialog that asks about deleting a project, with the confirms and cancels it has told the page about.
async function asking(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: ConfirmHost; confirms: SettingValue[]; cancels: SettingValue[] }> {
  const host = await mountElement<ConfirmHost>('cf-confirmation-dialog', {
    heading: 'Delete project',
    message: 'This cannot be undone.',
    open: true,
    ...settings,
  });
  const modal = inside(host, 'cf-modal-dialog');
  await vi.waitFor(() => expect(inside(modal, 'dialog').hasAttribute('open')).toBe(true));
  return { host, confirms: heard(host, 'cf-confirm'), cancels: heard(host, 'cf-cancel') };
}

const part = (host: HTMLElement, name: string): HTMLElement => inside(host, `[part="${name}"]`);

describe('confirmation-dialog', () => {
  it('renders cf-confirmation-dialog with its defaults', async () => {
    const host = await mount('<cf-confirmation-dialog></cf-confirmation-dialog>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('confirms once with the confirm button, closes, and does not call it a cancel', async () => {
    const { host, confirms, cancels } = await asking();
    await click(part(host, 'confirm-button'));
    await vi.waitFor(() => expect(host.open).toBe(false));
    expect([confirms, cancels]).toEqual([[null], []]);
  });

  it('cancels with the cancel button, with Escape, and with the close method, once each, and the next dialog starts fresh', async () => {
    const { host, confirms, cancels } = await asking();
    await click(part(host, 'cancel-button'));
    await vi.waitFor(() => expect(cancels).toHaveLength(1));
    await host.show();
    await vi.waitFor(() => expect(inside(inside(host, 'cf-modal-dialog'), 'dialog').hasAttribute('open')).toBe(true));
    inside<HTMLDialogElement>(inside(host, 'cf-modal-dialog'), 'dialog').dispatchEvent(new Event('cancel', { cancelable: true }));
    await vi.waitFor(() => expect(cancels).toHaveLength(2));
    await host.show();
    await vi.waitFor(() => expect(inside(inside(host, 'cf-modal-dialog'), 'dialog').hasAttribute('open')).toBe(true));
    await host.close();
    await vi.waitFor(() => expect(cancels).toHaveLength(3));
    expect([confirms, host.open]).toEqual([[], false]);
  });

  it('puts the focus on the cancel button when there is no text to type', async () => {
    const { host } = await asking();
    await vi.waitFor(() => expect(host.shadowRoot?.activeElement).toBe(part(host, 'cancel-button')));
  });

  it('keeps the confirm button off until the required text matches exactly, and Enter confirms only then', async () => {
    const host = await mountElement<ConfirmHost>('cf-confirmation-dialog', { heading: 'Delete project', message: 'Sure?', requireText: 'delete' });
    const [opens, confirms] = [heard(host, 'cf-open'), heard(host, 'cf-confirm')];
    await host.show();
    await vi.waitFor(() => expect(opens).toHaveLength(1));
    await rendered();
    expect(host.shadowRoot?.activeElement).not.toBe(part(host, 'cancel-button'));
    const field = part(host, 'confirm-text');
    const confirm = part(host, 'confirm-button');
    expect(Reflect.get(confirm, 'disabled')).toBe(true);
    await enter(field, 'delet');
    await enter(field, 'deleted');
    expect(Reflect.get(confirm, 'disabled')).toBe(true);
    await enter(field, 'delet');
    await press(field, 'Enter');
    await click(confirm);
    expect([Reflect.get(confirm, 'disabled'), confirms]).toEqual([true, []]);
    await enter(field, 'delete');
    expect(Reflect.get(confirm, 'disabled')).toBe(false);
    await press(field, 'Enter');
    expect(confirms).toEqual([null]);
  });

  it('does not close on a click on the backdrop when text is required, and clears the text after a close', async () => {
    const { host, cancels } = await asking({ requireText: 'delete' });
    const modal = inside(host, 'cf-modal-dialog');
    expect(Reflect.get(modal, 'persistent')).toBe(true);
    await enter(part(host, 'confirm-text'), 'del');
    await click(part(host, 'cancel-button'));
    await vi.waitFor(() => expect(cancels).toHaveLength(1));
    await host.show();
    await vi.waitFor(() => expect(inside(modal, 'dialog').hasAttribute('open')).toBe(true));
    expect(Reflect.get(part(host, 'confirm-text'), 'value')).toBe('');
  });

  it('shows the message, the labels it is given, and a warning icon and a warning button for the warning variant', async () => {
    const { host } = await asking({ variant: 'warning', confirmLabel: 'Delete it', cancelLabel: 'Keep it' });
    expect([textsOf(host, '[part="message"]'), textsOf(host, '[part="confirm-button"]'), textsOf(host, '[part="cancel-button"]')]).toEqual([
      ['This cannot be undone.'],
      ['Delete it'],
      ['Keep it'],
    ]);
    expect([Reflect.get(part(host, 'confirm-button'), 'variant'), host.shadowRoot?.querySelector('.cf-confirmation-dialog__icon') === null]).toEqual([
      'warning',
      false,
    ]);
    const plain = await asking();
    expect([
      Reflect.get(part(plain.host, 'confirm-button'), 'variant'),
      plain.host.shadowRoot?.querySelector('.cf-confirmation-dialog__icon') === null,
    ]).toEqual(['primary', true]);
  });
});

describe('confirmDialog', () => {
  it('opens a dialog with the given words, answers yes or no, and leaves nothing on the page', async () => {
    for (const [button, answer] of [
      ['confirm-button', true],
      ['cancel-button', false],
    ] as const) {
      const words = { heading: 'Delete project', message: 'This cannot be undone.', confirmLabel: 'Delete', cancelLabel: 'Keep' };
      const answered = confirmDialog(words);
      const dialog = document.body.querySelector<ConfirmHost>('cf-confirmation-dialog');
      if (!dialog) {
        throw new Error('no dialog on the page');
      }
      await vi.waitFor(() => expect(inside(inside(dialog, 'cf-modal-dialog'), 'dialog').hasAttribute('open')).toBe(true));
      expect([...textsOf(dialog, '[part="confirm-button"]'), ...textsOf(dialog, '[part="cancel-button"]')]).toEqual(['Delete', 'Keep']);
      expect([Reflect.get(dialog, 'heading'), Reflect.get(dialog, 'message')]).toEqual([words.heading, words.message]);
      await click(part(dialog, button));
      expect(await answered).toBe(answer);
      expect(document.body.querySelector('cf-confirmation-dialog')).toBeNull();
    }
  });

  it('passes on the variant and the text that the user has to type', async () => {
    const answered = confirmDialog({ heading: 'Delete project', variant: 'warning', requireText: 'delete' });
    const dialog = document.body.querySelector<ConfirmHost>('cf-confirmation-dialog');
    if (!dialog) {
      throw new Error('no dialog on the page');
    }
    expect([Reflect.get(dialog, 'variant'), Reflect.get(dialog, 'requireText')]).toEqual(['warning', 'delete']);
    await vi.waitFor(() => expect(inside(inside(dialog, 'cf-modal-dialog'), 'dialog').hasAttribute('open')).toBe(true));
    await click(part(dialog, 'cancel-button'));
    expect(await answered).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['heading'],
});
