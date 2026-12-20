import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './copy-to-clipboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './copy-to-clipboard.samples.ts';

interface CopyHost extends HTMLElement {
  state: string;
  value: string;
  target: string;
  copy: () => Promise<void>;
}

// Gives navigator a clipboard that writes to the list, or that refuses.
function clipboard(refuse = false): string[] {
  const written: string[] = [];
  vi.stubGlobal('navigator', {
    clipboard: { writeText: (text: string) => (refuse ? Promise.reject(new Error('denied')) : Promise.resolve(void written.push(text))) },
  });
  return written;
}
const copier = (settings: Record<string, SettingValue> = {}, html = ''): Promise<CopyHost> =>
  mountElement<CopyHost>('cf-copy-to-clipboard', settings, html);
// A screen reader announcer on the page, which records what it is told.
function listener(): Array<[string, string | undefined]> {
  const told: Array<[string, string | undefined]> = [];
  document.body.append(
    Object.assign(document.createElement('cf-live-region-announcer'), {
      announce: (message: string, politeness?: string) => Promise.resolve(void told.push([message, politeness])),
    }),
  );
  return told;
}
const labelOf = (host: HTMLElement): string => textsOf(host, 'button')[0] ?? '';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('copy-to-clipboard', () => {
  it('renders cf-copy-to-clipboard with its defaults', async () => {
    const host = await mount('<cf-copy-to-clipboard></cf-copy-to-clipboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('copies the value on a click, shows Copied, tells the page once, and returns to rest after the duration', async () => {
    const written = clipboard();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const host = await copier({ value: 'abc', label: 'Copy ID', duration: 500 });
    const [copies, errors] = [heard(host, 'cf-copy'), heard(host, 'cf-copy-error')];
    const told = listener();
    expect([labelOf(host), inside(host, 'button').getAttribute('aria-label')]).toEqual(['Copy ID', null]);
    await click(inside(host, 'button'));
    await vi.advanceTimersByTimeAsync(0);
    expect([written, copies, errors.length, host.state, labelOf(host)]).toEqual([['abc'], [{ value: 'abc' }], 0, 'copied', 'Copied']);
    expect(inside(host, 'button').classList.contains('cf-copy-to-clipboard__button--copied')).toBe(true);
    expect(told).toEqual([['Copied', 'polite']]);
    await vi.advanceTimersByTimeAsync(300);
    await host.copy();
    await vi.advanceTimersByTimeAsync(199);
    expect(host.state).toBe('copied');
    await vi.advanceTimersByTimeAsync(300);
    expect(host.state).toBe('copied');
    await vi.advanceTimersByTimeAsync(1);
    expect(host.state).toBe('idle');
  });

  it('copies the first of the value, the target element, and its own text', async () => {
    const written = clipboard();
    const field = Object.assign(document.createElement('input'), { id: 'source', value: ' from field ' });
    const host = await copier({ target: '#source' }, 'own text');
    document.body.append(field);
    await host.copy();
    host.target = '#nothing';
    await host.copy();
    host.target = '';
    host.value = 'given';
    host.target = '#source';
    await host.copy();
    const command = Object.assign(document.createElement('pre'), { id: 'command', textContent: ' npm test ' });
    document.body.append(command);
    host.value = '';
    host.target = '#command';
    await host.copy();
    expect(written).toEqual(['from field', 'own text', 'given', 'npm test']);
  });

  it('says Could not copy, tells the page with the text, and returns to rest when the browser refuses', async () => {
    clipboard(true);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const host = await copier({ value: 'abc' });
    const [copies, errors] = [heard(host, 'cf-copy'), heard(host, 'cf-copy-error')];
    const told = listener();
    await click(inside(host, 'button'));
    await vi.advanceTimersByTimeAsync(0);
    expect([host.state, labelOf(host), copies.length, errors]).toEqual(['failed', 'Could not copy', 0, [{ value: 'abc' }]]);
    expect(told).toEqual([['Could not copy', 'assertive']]);
    await vi.advanceTimersByTimeAsync(2000);
    expect(host.state).toBe('idle');
  });

  it('copies with the older command when the browser has no clipboard, and reports its refusal', async () => {
    vi.stubGlobal('navigator', {});
    const run = vi.fn((_command: string): boolean => true);
    Object.defineProperty(document, 'execCommand', { value: run, configurable: true });
    const host = await copier({ value: 'abc' });
    const [copies, errors] = [heard(host, 'cf-copy'), heard(host, 'cf-copy-error')];
    await host.copy();
    expect([run, copies, document.querySelectorAll('textarea').length]).toEqual([expect.anything(), [{ value: 'abc' }], 0]);
    expect(run).toHaveBeenCalledWith('copy');
    run.mockReturnValue(false);
    await host.copy();
    expect([errors, host.state]).toEqual([[{ value: 'abc' }], 'failed']);
  });

  it('does nothing while disabled', async () => {
    const written = clipboard();
    const host = await copier({ value: 'abc', disabled: true });
    const copies = heard(host, 'cf-copy');
    await click(inside(host, 'button'));
    await host.copy();
    expect([written, copies, host.state, inside(host, 'button').hasAttribute('disabled')]).toEqual([[], [], 'idle', true]);
  });

  it('shows the value beside the button when inline, and names an icon only button by its label', async () => {
    const host = await copier({ value: 'abc', inline: true, iconOnly: true, label: 'Copy ID' });
    expect(textsOf(host, '[part="value"]')).toEqual(['abc']);
    expect([textsOf(host, 'button')[0], inside(host, 'button').getAttribute('aria-label')]).toEqual(['', 'Copy ID']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['duration', 'target', 'value'],
});
