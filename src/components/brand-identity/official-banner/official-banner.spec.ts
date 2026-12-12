import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './official-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send } from '../../../../spec-support/user.ts';
import { samples } from './official-banner.samples.ts';

describe('official-banner', () => {
  it('renders bx-official-banner with its defaults', async () => {
    const host = await mount('<bx-official-banner></bx-official-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens and closes its explanation, and tells the page once for each change', async () => {
    const host = await mountElement<HTMLElement & { open: boolean }>('bx-official-banner');
    const toggles = heard(host, 'toggle');
    const details = inside<HTMLDetailsElement>(host, 'details');
    expect(details.open).toBe(false);
    details.open = true;
    await send(details, new Event('toggle'));
    expect([host.open, toggles]).toEqual([true, [{ open: true }]]);
    await send(details, new Event('toggle'));
    expect(toggles).toHaveLength(1);
    details.open = false;
    await send(details, new Event('toggle'));
    expect([host.open, toggles]).toEqual([false, [{ open: true }, { open: false }]]);
  });

  it('shows the explanation when it is set open', async () => {
    const host = await mountElement('bx-official-banner', { open: true });
    expect(inside<HTMLDetailsElement>(host, 'details').open).toBe(true);
  });

});

checkContract(import.meta.dirname, samples);
