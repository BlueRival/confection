import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './exit-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './exit-this-page.samples.ts';

interface ExitHost extends HTMLElement {
  exit: (reason?: string) => Promise<boolean>;
}

const bar = (settings: Record<string, SettingValue> = {}): Promise<ExitHost> =>
  mountElement<ExitHost>('cf-exit-this-page', { href: '#safe', ...settings });
const hint = (host: HTMLElement): string => textsOf(host, '[part="hint"]')[0] ?? '';
const status = (host: HTMLElement): string => textsOf(host, '[part="status"]')[0] ?? '';
const shift = (more: KeyboardEventInit = {}): Promise<KeyboardEvent> => press(document, 'Shift', more);

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

// Replaces the page replacement of the browser with a mock, and gives it.
const leaving = () => vi.spyOn(window.location, 'replace').mockImplementation(() => {});

describe('exit-this-page', () => {
  it('renders cf-exit-this-page with its defaults', async () => {
    const host = await mount('<cf-exit-this-page></cf-exit-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('leaves at once on a click, tells the page why, and keeps a click with a modifier key for the browser', async () => {
    const replace = leaving();
    const host = await bar();
    const exits = heard(host, 'cf-exit');
    await click(inside(host, 'a'), { ctrlKey: true });
    await click(inside(host, 'a'), { button: 1 });
    expect([replace.mock.calls.length, exits.length]).toEqual([0, 0]);
    const plain = await click(inside(host, 'a'));
    expect([plain.defaultPrevented, replace.mock.calls, exits, status(host)]).toEqual([true, [['#safe']], [{ reason: 'click' }], 'Exiting']);
  });

  it('leaves on 3 presses of Shift within a second, and shows the count while it counts', async () => {
    const replace = leaving();
    const host = await bar();
    const exits = heard(host, 'cf-exit');
    expect([hint(host), status(host)]).toEqual(['Press Shift 3 times', '']);
    await shift();
    expect([hint(host), status(host)]).toEqual(['Shift', 'Shift']);
    await shift();
    expect([hint(host), status(host)]).toEqual(['Shift, Shift', 'Shift, Shift']);
    await shift();
    expect([replace.mock.calls, exits, hint(host), status(host)]).toEqual([[['#safe']], [{ reason: 'keyboard' }], 'Press Shift 3 times', 'Exiting']);
  });

  it('starts the count again after another key, after a second, and ignores a held key', async () => {
    const replace = leaving();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const host = await bar();
    await shift();
    await shift({ repeat: true });
    await shift();
    await press(document, 'a');
    expect([hint(host), status(host)]).toEqual(['Press Shift 3 times', '']);
    await shift();
    await shift();
    await vi.advanceTimersByTimeAsync(999);
    expect(hint(host)).toBe('Shift, Shift');
    await vi.advanceTimersByTimeAsync(1);
    await send(host, new Event('x'));
    expect(hint(host)).toBe('Press Shift 3 times');
    await shift();
    await shift();
    expect(replace).not.toHaveBeenCalled();
  });

  it('stays on the page when a listener cancels the exit, and starts the count again', async () => {
    const replace = leaving();
    const host = await bar();
    host.addEventListener('cf-exit', (event) => event.preventDefault());
    await shift();
    await shift();
    await shift();
    expect([replace.mock.calls.length, hint(host), status(host)]).toEqual([0, 'Press Shift 3 times', '']);
    expect(await host.exit()).toBe(false);
    expect((await click(inside(host, 'a'))).defaultPrevented).toBe(true);
    expect(replace).not.toHaveBeenCalled();
  });

  it('offers exit() that gives true and tells the page the reason, "method" by default', async () => {
    const replace = leaving();
    const host = await bar({ href: '#elsewhere' });
    const exits = heard(host, 'cf-exit');
    expect([await host.exit(), await host.exit('timeout')]).toEqual([true, true]);
    expect([exits, replace.mock.calls]).toEqual([
      [{ reason: 'method' }, { reason: 'timeout' }],
      [['#elsewhere'], ['#elsewhere']],
    ]);
  });

  it('shows its label and hint, and stops listening for Shift when it leaves the page', async () => {
    const replace = leaving();
    const host = await bar({ label: 'Leave now', hint: 'Tap Shift' });
    expect([textsOf(host, '[part="label"]'), hint(host), inside(host, 'a').getAttribute('href')]).toEqual([['Leave now'], 'Tap Shift', '#safe']);
    host.remove();
    await shift();
    await shift();
    await shift();
    expect(replace).not.toHaveBeenCalled();
  });
});

checkContract(import.meta.dirname, samples);
