import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, ready, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './toast-region.tsx';
import './toast.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, point, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './toast.samples.ts';
import { showToast } from './toast.helpers.ts';

interface ToastHost extends HTMLElement {
  duration: number;
  variant: string;
  leaving: boolean;
  dismiss(reason?: string): Promise<void>;
}

// A toast that stays until it is told otherwise, with the closes it has told the page about.
async function toast(settings: Record<string, SettingValue> = {}): Promise<{ host: ToastHost; closes: SettingValue[] }> {
  const host = await mountElement<ToastHost>('cf-toast', { duration: 0, ...settings }, 'Saved');
  return { host, closes: heard(host, 'cf-close') };
}

describe('toast', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders cf-toast with its defaults', async () => {
    const host = await mount('<cf-toast></cf-toast>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A page built with a framework sets the properties after the toast has joined the page.
  it('closes after a duration that is set once it is on the page', async () => {
    const host = await mount<HTMLElement & { duration: number }>('<cf-toast duration="0"></cf-toast>');
    const closed = new Promise<string>((resolve) =>
      host.addEventListener('cf-close', (event) => resolve((event as CustomEvent<{ reason: string }>).detail.reason), { once: true }),
    );
    host.duration = 1;
    expect(await closed).toBe('timeout');
  });

  // A page script sets the properties in the same turn in which the toast joins the page, before its first render.
  it('closes after a duration that is set in the turn in which it joins the page', async () => {
    const host = Object.assign(document.createElement('cf-toast'), { duration: 6000 });
    const closed = new Promise<string>((resolve) =>
      host.addEventListener('cf-close', (event) => resolve((event as CustomEvent<{ reason: string }>).detail.reason), { once: true }),
    );
    document.body.replaceChildren(host);
    Object.assign(host, { duration: 1 });
    expect(await closed).toBe('timeout');
  });

  it('stays when it becomes an error once it is on the page', async () => {
    await mount('<cf-toast duration="0"></cf-toast><cf-toast duration="0"></cf-toast>');
    const [first, second] = [...document.querySelectorAll<HTMLElement & { duration: number; variant: string }>('cf-toast')];
    if (first === undefined || second === undefined) {
      throw new Error('The page has no two toasts');
    }
    const closed: Element[] = [];
    first.addEventListener('cf-close', () => closed.push(first));
    const secondClosed = new Promise<void>((resolve) => second.addEventListener('cf-close', () => resolve(), { once: true }));
    first.duration = 1;
    first.variant = 'error';
    second.duration = 2;
    await secondClosed;
    expect(closed).toEqual([]);
  });

  it('runs the action function given to showToast when the user presses the action button', async () => {
    document.body.replaceChildren();
    const pressed: string[] = [];
    const shown = showToast({ message: 'Project deleted', actionLabel: 'Undo', duration: 0, onAction: () => pressed.push('undo') });
    await ready(shown);
    const button = shown.shadowRoot?.querySelector<HTMLButtonElement>('[part="action"]');
    if (!button) {
      throw new Error('The toast has no action button');
    }
    button.click();
    expect(pressed).toEqual(['undo']);
  });

  it('is a polite status, an error is an assertive alert, and a change of variant changes the role', async () => {
    const { host } = await toast();
    const roles = (): Array<string | null> => ['role', 'aria-live', 'aria-atomic'].map((name) => host.getAttribute(name));
    const first = roles();
    host.variant = 'error';
    const second = roles();
    host.variant = 'success';
    expect([first, second, roles()]).toEqual([
      ['status', 'polite', 'true'],
      ['alert', null, 'true'],
      ['status', 'polite', 'true'],
    ]);
    await send(host, new Event('x'));
    expect(textsOf(host, '.cf-visually-hidden-text')).toEqual(['Success:']);
  });

  it('closes by itself after its duration with the reason timeout, and an error stays', async () => {
    const { host, closes } = await toast();
    const error = await toast({ variant: 'error' });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    host.duration = 5000;
    error.host.duration = 5000;
    await vi.advanceTimersByTimeAsync(4999);
    expect(closes).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect([closes, error.closes]).toEqual([[{ reason: 'timeout' }], []]);
  });

  it('stays open when the pointer enters a toast that has no time to run', async () => {
    const { host, closes } = await toast();
    await point(host, 'mouseenter');
    await point(host, 'mouseleave');
    expect([closes, host.leaving]).toEqual([[], false]);
  });

  it('stops its time while the pointer is over it, and goes on with what was left', async () => {
    const { host, closes } = await toast();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    host.duration = 5000;
    await vi.advanceTimersByTimeAsync(3000);
    await point(host, 'mouseenter');
    await vi.advanceTimersByTimeAsync(10000);
    expect(closes).toEqual([]);
    await point(host, 'mouseleave');
    await vi.advanceTimersByTimeAsync(1999);
    expect(closes).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(closes).toEqual([{ reason: 'timeout' }]);
  });

  it('stops its time while the focus is in it, also when the focus moves from one of its buttons to the other', async () => {
    const { host, closes } = await toast({ actionLabel: 'Undo' });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    host.duration = 5000;
    await vi.advanceTimersByTimeAsync(3000);
    const within = vi.spyOn(host, 'matches').mockReturnValue(true);
    host.dispatchEvent(new FocusEvent('focusin'));
    await vi.advanceTimersByTimeAsync(10000);
    host.dispatchEvent(new FocusEvent('focusout'));
    await vi.advanceTimersByTimeAsync(10000);
    expect(closes).toEqual([]);
    within.mockReturnValue(false);
    host.dispatchEvent(new FocusEvent('focusout'));
    await vi.advanceTimersByTimeAsync(1990);
    expect(closes).toEqual([]);
    await vi.advanceTimersByTimeAsync(20);
    expect([closes, within.mock.calls]).toEqual([[{ reason: 'timeout' }], [[':focus-within'], [':focus-within']]]);
  });

  it('closes once with the close button, once with the action button after it tells the page, and once with dismiss', async () => {
    const withAction = await toast({ actionLabel: 'Undo' });
    const actions = heard(withAction.host, 'cf-action');
    await click(inside(withAction.host, '[part="action"]'));
    expect([actions, withAction.closes, withAction.host.leaving]).toEqual([[null], [{ reason: 'action' }], true]);
    await click(inside(withAction.host, '[part="close"]'));
    await withAction.host.dismiss();
    expect(withAction.closes).toHaveLength(1);
    const plain = await toast();
    expect(plain.host.shadowRoot?.querySelector('[part="action"]')).toBeNull();
    await click(inside(plain.host, '[part="close"]'));
    expect(plain.closes).toEqual([{ reason: 'close-button' }]);
    const other = await toast();
    void other.host.dismiss('method');
    await rendered();
    expect(other.closes).toEqual([{ reason: 'method' }]);
  });

  it('leaves the page when its way out has finished', async () => {
    const { host } = await toast();
    await host.dismiss();
    expect(host.isConnected).toBe(false);
  });

  it('removes the oldest toast with the reason limit when a fourth one is shown, and shows an unknown variant as info', async () => {
    document.body.replaceChildren();
    const shown = ['one', 'two', 'three'].map((message) =>
      showToast({ message, duration: 0, variant: (message === 'one' ? 'odd' : 'info') as 'info' }),
    );
    await Promise.all(shown.map(ready));
    const closes = shown.map((one) => heard(one, 'cf-close'));
    expect(inside(shown[0] as HTMLElement, '.cf-toast').className).toBe('cf-toast');
    const fourth = showToast({ message: 'four', duration: 0 });
    await ready(fourth);
    await vi.waitFor(() => expect(closes[0]).toEqual([{ reason: 'limit' }]));
    expect(closes.slice(1)).toEqual([[], []]);
  });

  it('stays on the page until its exit motion has ended, also when the motion is cancelled', async () => {
    const ends: readonly ((motion: PromiseWithResolvers<void>) => void)[] = [
      (motion) => motion.resolve(),
      (motion) => motion.reject(new Error('cancelled')),
    ];
    for (const end of ends) {
      const { host } = await toast();
      const motion = Promise.withResolvers<void>();
      const asked = Promise.withResolvers<void>();
      Object.assign(inside(host, '[part="container"]'), {
        getAnimations: () => {
          asked.resolve();
          return [{ finished: motion.promise }];
        },
      });
      const gone = host.dismiss();
      await asked.promise;
      await rendered();
      expect(host.isConnected).toBe(true);
      end(motion);
      await gone;
      expect(host.isConnected).toBe(false);
    }
  });
});

describe('showToast on a page that does not define cf-toast', () => {
  it('says so, and shows nothing', () => {
    const create = document.createElement.bind(document);
    const spy = vi.spyOn(document, 'createElement').mockImplementation((name: string) => create(name === 'cf-toast' ? 'div' : name));
    expect(() => showToast({ message: 'Saved' })).toThrow('cf-toast is not defined on this page');
    spy.mockRestore();
    expect(document.querySelector('cf-toast-region')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['duration'],
});
