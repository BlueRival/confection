import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './loading-overlay.tsx';
import { samples } from './loading-overlay.samples.ts';

const FORM = '<button id="save">Save</button>';
const open = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> => mountElement('cf-loading-overlay', settings, FORM);
const isVeiled = (host: HTMLElement): boolean => allInside(host, '[part="veil"]').length > 0;
const isBlocked = (host: HTMLElement): boolean => inside(host, '[part="content"]').hasAttribute('inert');
const said = (host: HTMLElement): string[] => textsOf(host, '[part="status"]');

async function set(host: HTMLElement, settings: Record<string, SettingValue>): Promise<void> {
  Object.assign(host, settings);
  await rendered();
}
async function wait(ms: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(ms);
  await rendered();
}

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] }));
afterEach(() => vi.useRealTimers());

describe('loading-overlay', () => {
  it('leaves the content alone while nothing loads', async () => {
    const host = await open();
    expect([isBlocked(host), isVeiled(host), said(host), inside(host, '[part="base"]').getAttribute('aria-busy')]).toEqual([
      false,
      false,
      [''],
      'false',
    ]);
  });

  it('blocks the content at once, and shows the veil and speaks only when the answer takes longer than a moment', async () => {
    const host = await open();
    await set(host, { loading: true, label: 'Loading orders' });
    expect([isBlocked(host), isVeiled(host), said(host)]).toEqual([true, false, ['']]);
    await wait(300);
    expect([isBlocked(host), isVeiled(host), said(host)]).toEqual([true, true, ['Loading orders']]);
  });

  it('never flickers for a fast answer, and says nothing about it', async () => {
    const host = await open();
    await set(host, { loading: true });
    await wait(200);
    await set(host, { loading: false });
    await wait(1000);
    expect([isBlocked(host), isVeiled(host), said(host)]).toEqual([false, false, ['']]);
  });

  it('shows the veil from the start when the region starts loading', async () => {
    const host = await open({ loading: true });
    expect([isBlocked(host), isVeiled(host), said(host)]).toEqual([true, true, ['Loading']]);
  });

  it('says that the content is there, and is quiet after two seconds', async () => {
    const host = await open({ loading: true });
    await set(host, { loading: false });
    expect([isVeiled(host), said(host)]).toEqual([false, ['Loaded']]);
    await wait(2000);
    expect(said(host)).toEqual(['']);
    await set(host, { delay: 0, loadedLabel: 'Orders loaded', loading: true });
    await wait(0);
    await set(host, { loading: false });
    expect(said(host)).toEqual(['Orders loaded']);
  });

  it('gives the focus back to the control that had it, or to the region when the control is gone', async () => {
    const host = await open();
    const button = host.querySelector<HTMLElement>('#save');
    button?.focus();
    const back = vi.spyOn(HTMLElement.prototype, 'focus');
    await set(host, { loading: true });
    button?.blur();
    await set(host, { loading: false });
    expect(back.mock.contexts).toEqual([button]);
    button?.focus();
    back.mockClear();
    await set(host, { loading: true });
    button?.blur();
    button?.remove();
    await set(host, { loading: false });
    expect(back.mock.contexts).toEqual([inside(host, '[part="base"]')]);
    back.mockRestore();
  });

  it('leaves the focus where the reader took it meanwhile', async () => {
    const host = await open();
    const other = document.createElement('button');
    document.body.append(other);
    host.querySelector<HTMLElement>('#save')?.focus();
    await set(host, { loading: true });
    other.focus();
    await set(host, { loading: false });
    expect(document.activeElement).toBe(other);
    other.remove();
  });
});

// These two show only after a change of `loading`, which the tests above make.
checkContract(import.meta.dirname, samples, { settings: ['delay', 'loadedLabel'] });
