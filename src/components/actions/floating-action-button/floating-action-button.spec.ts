import { describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { inside } from '../../../../spec-support/user.ts';
import './floating-action-button.tsx';
import { samples } from './floating-action-button.samples.ts';

const SETTINGS = { icon: 'edit', label: 'Write a message' };

describe('floating-action-button', () => {
  it('shows only its icon, and gives its label as the name and as the text of the tooltip', async () => {
    const host = await mountElement('cf-floating-action-button', SETTINGS);
    const button = inside(host, 'button');
    expect([button.getAttribute('aria-label'), button.textContent, button.getAttribute('type')]).toEqual(['Write a message', '', 'button']);
    expect(Reflect.get(inside(host, 'cf-tooltip'), 'text')).toBe('Write a message');
  });

  it('shows its label next to the icon when extended, and then needs no tooltip', async () => {
    const host = await mountElement('cf-floating-action-button', { ...SETTINGS, extended: true });
    expect([inside(host, 'button').textContent, inside(host, 'button').hasAttribute('aria-label')]).toEqual(['Write a message', false]);
    expect(host.shadowRoot?.querySelector('cf-tooltip')).toBeNull();
  });

  it('is a link when it has an address', async () => {
    const host = await mountElement('cf-floating-action-button', { ...SETTINGS, href: '#write' });
    expect([inside(host, 'a').getAttribute('href'), inside(host, 'a').getAttribute('aria-label')]).toEqual(['#write', 'Write a message']);
    expect(host.shadowRoot?.querySelector('button')).toBeNull();
  });

  it('tells the page about a press with a click', async () => {
    const host = await mountElement('cf-floating-action-button', SETTINGS);
    let clicks = 0;
    host.addEventListener('click', () => {
      clicks += 1;
    });
    inside(host, 'button').click();
    expect(clicks).toBe(1);
  });

  it('warns once when it has no label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-floating-action-button', { icon: 'edit' });
    Reflect.set(host, 'icon', 'plus');
    await rendered();
    expect(warn.mock.calls.map(([text]) => text)).toEqual(['cf-floating-action-button needs a label: it is the accessible name of the button.']);
    warn.mockRestore();
  });
});

checkContract(import.meta.dirname, samples);
