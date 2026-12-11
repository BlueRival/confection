import { describe, expect, it } from 'vitest';
import { mount, ready } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './toast-region.tsx';
import './toast.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './toast.samples.ts';
import { showToast } from './toast.helpers.ts';

const TAGS = ['bx-toast', 'bx-toast-region'];

describe('toast', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-toast with its defaults', async () => {
    const host = await mount('<bx-toast></bx-toast>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A page built with a framework sets the properties after the toast has joined the page.
  it('closes after a duration that is set once it is on the page', async () => {
    const host = await mount<HTMLElement & { duration: number }>('<bx-toast duration="0"></bx-toast>');
    const closed = new Promise<string>((resolve) => host.addEventListener('bx-close', (event) => resolve((event as CustomEvent<{ reason: string }>).detail.reason), { once: true }));
    host.duration = 1;
    expect(await closed).toBe('timeout');
  });

  // A page script sets the properties in the same turn in which the toast joins the page, before its first render.
  it('closes after a duration that is set in the turn in which it joins the page', async () => {
    const host = Object.assign(document.createElement('bx-toast'), { duration: 6000 });
    const closed = new Promise<string>((resolve) => host.addEventListener('bx-close', (event) => resolve((event as CustomEvent<{ reason: string }>).detail.reason), { once: true }));
    document.body.replaceChildren(host);
    Object.assign(host, { duration: 1 });
    expect(await closed).toBe('timeout');
  });

  it('stays when it becomes an error once it is on the page', async () => {
    await mount('<bx-toast duration="0"></bx-toast><bx-toast duration="0"></bx-toast>');
    const [first, second] = [...document.querySelectorAll<HTMLElement & { duration: number; variant: string }>('bx-toast')];
    if (first === undefined || second === undefined) throw new Error('The page has no two toasts');
    const closed: Element[] = [];
    first.addEventListener('bx-close', () => closed.push(first));
    const secondClosed = new Promise<void>((resolve) => second.addEventListener('bx-close', () => resolve(), { once: true }));
    first.duration = 1;
    first.variant = 'error';
    second.duration = 2;
    await secondClosed;
    expect(closed).toEqual([]);
  });

  it('runs the action function given to showToast when the user presses the action button', async () => {
    document.body.replaceChildren();
    const pressed: string[] = [];
    const toast = showToast({ message: 'Project deleted', actionLabel: 'Undo', duration: 0, onAction: () => pressed.push('undo') });
    await ready(toast);
    const button = toast.shadowRoot?.querySelector<HTMLButtonElement>('[part="action"]');
    if (!button) throw new Error('The toast has no action button');
    button.click();
    expect(pressed).toEqual(['undo']);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['duration'],
  classes: ['bx-toast--warning'],
});
