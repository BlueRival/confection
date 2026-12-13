import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './disclosure.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { heard, inside, send } from '../../../../spec-support/user.ts';
import { samples } from './disclosure.samples.ts';

describe('disclosure', () => {
  it('renders bx-disclosure with its defaults', async () => {
    const host = await mount('<bx-disclosure></bx-disclosure>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens and closes with the details element, says the new state in its event once, and keeps open in step', async () => {
    const host = await mountElement<HTMLElement & { open: boolean }>('bx-disclosure', { summary: 'More' }, 'Body');
    const toggles = heard(host, 'toggle');
    const details = inside<HTMLDetailsElement>(host, 'details');
    details.open = true;
    await send(details, new Event('toggle'));
    await send(details, new Event('toggle'));
    expect([host.open, host.hasAttribute('open'), toggles]).toEqual([true, true, [{ open: true }]]);
    details.open = false;
    await send(details, new Event('toggle'));
    expect([host.open, toggles]).toEqual([false, [{ open: true }, { open: false }]]);
  });

  it('opens its details when the open setting is set, and passes the name for a group', async () => {
    const host = await mountElement<HTMLElement>('bx-disclosure', { summary: 'More', open: true, name: 'group' }, 'Body');
    const details = inside<HTMLDetailsElement>(host, 'details');
    expect([details.open, details.getAttribute('name')]).toEqual([true, 'group']);
  });

  it('closes and opens when the page changes the setting after it is drawn', async () => {
    const host = await mountElement<HTMLElement & { open: boolean }>('bx-disclosure', { summary: 'More', open: true }, 'Body');
    const details = inside<HTMLDetailsElement>(host, 'details');
    host.open = false;
    await rendered();
    expect(details.open).toBe(false);
    host.open = true;
    await rendered();
    expect(details.open).toBe(true);
  });

});

checkContract(import.meta.dirname, samples);
