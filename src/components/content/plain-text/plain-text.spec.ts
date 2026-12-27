import { afterEach, describe, expect, it, vi } from 'vitest';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { inside } from '../../../../spec-support/user.ts';
import './plain-text.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './plain-text.samples.ts';

const base = (host: HTMLElement): HTMLElement => inside(host, '[part="base"]');

describe('plain-text', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the spaces and line breaks of its text, without the indent of the page', async () => {
    const host = await mountElement('cf-plain-text', {}, '\n    a  b\n      c\n\n    d\n  ');
    expect(base(host).textContent).toBe('a  b\n  c\n\nd');
  });

  it('shows the new text when the page changes it', async () => {
    const host = await mountElement('cf-plain-text', {}, 'old');
    host.textContent = 'new';
    await vi.waitFor(() => expect(base(host).textContent).toBe('new'));
  });

  it('is a stop of the Tab key only while a line does not fit', async () => {
    const resized = mockResizes();
    const host = await mountElement('cf-plain-text', {}, 'a long line');
    expect(base(host).hasAttribute('tabindex')).toBe(false);
    Object.defineProperty(base(host), 'scrollWidth', { value: 5000, configurable: true });
    await resized();
    expect(base(host).getAttribute('tabindex')).toBe('0');
    Object.defineProperty(base(host), 'scrollWidth', { value: 0, configurable: true });
    await resized();
    expect(base(host).hasAttribute('tabindex')).toBe(false);
  });

  it('is a region with a name only when it is given one', async () => {
    const named = base(await mountElement('cf-plain-text', { label: 'Log' }, 'a'));
    const plain = base(await mountElement('cf-plain-text', {}, 'a'));
    expect([named.getAttribute('role'), named.getAttribute('aria-label')]).toEqual(['region', 'Log']);
    expect([plain.hasAttribute('role'), plain.hasAttribute('aria-label')]).toEqual([false, false]);
  });
});

checkContract(import.meta.dirname, samples, { slots: [''] });
