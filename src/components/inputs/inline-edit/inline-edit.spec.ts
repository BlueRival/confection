import { describe, expect, it } from 'vitest';
import './inline-edit.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './inline-edit.samples.ts';

interface EditHost extends HTMLElement {
  editing: boolean;
  error: string;
  open(): Promise<void>;
  cancel(): Promise<void>;
  save(): Promise<void>;
}

// The inline edit of a budget, and its editor. The editor is a plain input, which holds the text.
async function budget(settings: Record<string, SettingValue> = {}): Promise<{ host: EditHost; editor: HTMLInputElement; edit: () => HTMLElement }> {
  const host = await mountElement<EditHost>(
    'cf-inline-edit',
    { fieldLabel: 'Budget', rowName: 'storefront', value: '$60', ...settings },
    '<input slot="editor" value="60">',
  );
  return { host, editor: present(host.querySelector('input')), edit: () => inside(host, '[part="edit-action"]') };
}

// The DOM here does not send a key of a slotted editor through the slot, so a key reaches the form directly.
const keyInForm = (host: HTMLElement, key: string): Promise<KeyboardEvent> => press(inside(host, 'form'), key);

// Waits for the focus that follows an opened or closed editor.
const settled = async (): Promise<void> => {
  for (let step = 0; step < 4; step++) {
    await rendered();
  }
};

describe('inline-edit', () => {
  it('renders cf-inline-edit with its defaults', async () => {
    const host = await mount('<cf-inline-edit></cf-inline-edit>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens with the edit action, labels the action and the editor, and moves the focus to the editor', async () => {
    const { host, editor, edit } = await budget();
    expect(Reflect.get(edit(), 'label')).toBe('Edit budget for storefront');
    await click(edit());
    await settled();
    expect([host.editing, host.hasAttribute('editing')]).toEqual([true, true]);
    expect([Reflect.get(editor, 'label'), Reflect.get(editor, 'hideLabel')]).toEqual(['Budget for storefront', true]);
    expect(document.activeElement).toBe(editor);
    expect(textsOf(host, '[part="value"]')).toEqual([]);
  });

  it('saves on submit, tells the page the text once each, and keeps the editor open for the page', async () => {
    const { host, editor } = await budget({ editing: true });
    const saved: SettingValue[] = [];
    host.addEventListener('cf-save', (event) => saved.push(event instanceof CustomEvent ? event.detail : null));
    editor.value = '75';
    const submit = await send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true }));
    expect([saved, submit.defaultPrevented, host.editing]).toEqual([[{ value: '75' }], true, true]);
    await send(inside(host, '[part="save"]'), new Event('submit', { bubbles: true, cancelable: true }));
    expect(saved).toEqual([{ value: '75' }, { value: '75' }]);
    host.editing = false;
    await settled();
    expect(textsOf(host, '[role="status"]')).toEqual(['Budget updated']);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="edit-action"]'));
  });

  it('cancels with Escape and the Cancel button, restores the text, and says nothing is updated', async () => {
    const { host, editor } = await budget({ editing: true, error: 'Too high' });
    const cancelled: SettingValue[] = [];
    host.addEventListener('cf-cancel', (event) => cancelled.push(event instanceof CustomEvent ? event.detail : null));
    editor.value = '99';
    await keyInForm(host, 'Escape');
    expect([host.editing, editor.value, host.error, cancelled.length]).toEqual([false, '60', '', 1]);
    expect(textsOf(host, '[role="status"]')).toEqual(['']);
    await click(inside(host, '[part="edit-action"]'));
    editor.value = '88';
    await click(inside(host, '[part="cancel"]'));
    expect([host.editing, editor.value, cancelled.length]).toEqual([false, '60', 2]);
  });

  it('shows the note and no edit button when the editor closes in the same turn in which the person loses the right to edit', async () => {
    const { host } = await budget({ editing: true, note: 'Ask an owner' });
    Object.assign(host, { editing: false, canEdit: false });
    await settled();
    expect([host.editing, host.shadowRoot?.querySelector('[part="edit-action"]'), textsOf(host, '[part="note"]')]).toEqual([
      false,
      null,
      ['Ask an owner'],
    ]);
  });

  it('saves with Enter in the editor, and not while a person composes a letter or on a button', async () => {
    const { host, editor } = await budget({ editing: true });
    const saved = heard(host, 'cf-save');
    const enterFrom = (from: Element, more: KeyboardEventInit = {}): Promise<KeyboardEvent> => {
      const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...more });
      Object.defineProperty(event, 'target', { value: from });
      return send(inside(host, 'form'), event);
    };
    await enterFrom(editor, { isComposing: true });
    await enterFrom(inside(host, '[part="cancel"]'));
    expect(saved).toEqual([]);
    expect((await enterFrom(editor)).defaultPrevented).toBe(true);
    expect(saved).toEqual([{ value: '60' }]);
  });

  it.each([
    { variant: 'table-cell', size: 'sm' },
    { variant: 'heading', size: 'md' },
  ])('gives its editor the size $size in a $variant, and locks it while it is saving', async ({ variant, size }) => {
    const { host, editor } = await budget({ variant });
    for (const [name, value] of [
      ['readonly', false],
      ['size', 'lg'],
    ] as const) {
      Object.defineProperty(editor, name, { value, writable: true });
    }
    Object.assign(host, { editing: true, saving: true });
    await settled();
    expect([Reflect.get(editor, 'readonly'), Reflect.get(editor, 'size')]).toEqual([true, size]);
  });

  it('does nothing while it is saving, and shows the error of the page in the editor', async () => {
    const { host, editor } = await budget({ editing: true, saving: true });
    const saved: SettingValue[] = [];
    host.addEventListener('cf-save', () => saved.push(1));
    await send(inside(host, 'form'), new Event('submit', { bubbles: true, cancelable: true }));
    await keyInForm(host, 'Escape');
    expect([saved.length, host.editing, inside(host, '[part="cancel"]').hasAttribute('disabled')]).toEqual([0, true, true]);
    host.error = 'Enter a number';
    await settled();
    expect(Reflect.get(editor, 'error')).toBe('Enter a number');
  });

  it('opens, saves and cancels by its methods', async () => {
    const { host, editor } = await budget();
    const saved: SettingValue[] = [];
    host.addEventListener('cf-save', (event) => saved.push(event instanceof CustomEvent ? event.detail : null));
    await host.save();
    expect(saved).toEqual([]);
    await host.open();
    editor.value = '70';
    await host.save();
    expect([host.editing, saved]).toEqual([true, [{ value: '70' }]]);
    await host.cancel();
    expect([host.editing, editor.value]).toEqual([false, '60']);
  });

  it('shows the note and no edit action when the reader may not edit, and ignores open', async () => {
    const { host } = await budget({ canEdit: false, note: 'Only owners can edit.' });
    expect(textsOf(host, '[part="note"]')).toEqual(['Only owners can edit.']);
    expect(host.shadowRoot?.querySelector('[part="edit-action"]')).toBeNull();
    await host.open();
    expect(host.editing).toBe(false);
  });

  it('refuses a second editor while another one has unsaved text, and asks before the page closes', async () => {
    await mount(
      '<cf-inline-edit field-label="Budget"><input slot="editor" value="60"></cf-inline-edit><cf-inline-edit field-label="Owner"><input slot="editor" value="ann"></cf-inline-edit>',
    );
    const [first, second] = [...document.querySelectorAll<EditHost>('cf-inline-edit')] as [EditHost, EditHost];
    const text = present(first.querySelector('input'));
    await first.open();
    await settled();
    text.value = '61';
    await second.open();
    await settled();
    expect([second.editing, first.error]).toEqual([false, 'Save or cancel the change to budget before you edit another value']);
    const leaving = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(leaving);
    expect(leaving.defaultPrevented).toBe(true);
    text.value = '60';
    const quiet = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(quiet);
    expect(quiet.defaultPrevented).toBe(false);
    await second.open();
    expect(second.editing).toBe(true);
  });

  it('shows the value of a heading at its level', async () => {
    const { host } = await budget({ variant: 'heading', headingLevel: 3 });
    expect(inside(host, '[part="value"]').localName).toBe('h3');
  });
});

describe('the focus of inline-edit', () => {
  it('goes to the editor only once the editor says it has drawn', async () => {
    const { host, editor } = await budget();
    const { promise: gate, resolve: drawn } = Promise.withResolvers<void>();
    Reflect.set(editor, 'componentOnReady', () => gate);
    await host.open();
    await rendered();
    expect(document.activeElement).not.toBe(editor);
    drawn();
    await gate;
    await rendered();
    expect(document.activeElement).toBe(editor);
  });

  it('opens without an editor in its slot, and has nothing to focus', async () => {
    const host = await mountElement<EditHost>('cf-inline-edit', { fieldLabel: 'Budget', rowName: 'storefront', value: '$60' });
    await host.open();
    expect(host.editing).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['error', 'fieldLabel', 'headingLevel', 'note', 'rowName', 'saving'],
});
