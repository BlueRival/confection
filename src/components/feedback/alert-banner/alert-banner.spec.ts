import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './alert-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './alert-banner.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send } from '../../../../spec-support/user.ts';

describe('alert-banner', () => {
  it('renders bx-alert-banner with its defaults', async () => {
    const host = await mount('<bx-alert-banner></bx-alert-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how an alert banner shows its actions', () => {
  it('shows the actions row only when something is in the actions slot', async () => {
    const host = await mountElement('bx-alert-banner', {}, '<a slot="actions" href="#next">Next</a>');
    const row = inside(host, '[part="actions"]');
    expect(row.hidden).toBe(true);
    await send(inside(host, 'slot[name="actions"]'), new Event('slotchange'));
    expect(row.hidden).toBe(false);
  });
});

describe('how an alert banner is dismissed', () => {
  it('hides itself once and tells the page why, and stays when the page cancels', async () => {
    const host = await mountElement('bx-alert-banner', { dismissible: true });
    const closes = heard(host, 'bx-close');
    await click(inside(host, '[part="dismiss"]'));
    expect([closes, host.hidden]).toEqual([[{ reason: 'close-button' }], true]);
    host.hidden = false;
    host.addEventListener('bx-close', (event) => event.preventDefault());
    await click(inside(host, '[part="dismiss"]'));
    expect([closes.length, host.hidden]).toEqual([2, false]);
  });

  it('shows no dismiss button unless it can be dismissed, and says a status or an alert as set', async () => {
    const host = await mountElement('bx-alert-banner', { variant: 'error' });
    expect([host.shadowRoot?.querySelector('[part="dismiss"]'), inside(host, '[part="container"]').getAttribute('role')]).toEqual([null, 'status']);
    Reflect.set(host, 'live', true);
    await rendered();
    expect(inside(host, '[part="container"]').getAttribute('role')).toBe('alert');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-alert-banner--emergency', 'bx-alert-banner--success'],
});
