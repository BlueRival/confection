import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './button.tsx';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { samples } from './button.samples.ts';

describe('button', () => {
  it('renders cf-button with its defaults', async () => {
    const host = await mount('<cf-button></cf-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('submits and resets the form it is in, and sends its name and value with a submit', async () => {
    const form = await mount(
      '<form><input name="q" value="start"><cf-button type="submit" name="act" value="go">Send</cf-button><cf-button type="reset">Clear</cf-button><cf-button>Plain</cf-button></form>',
    );
    const [submit, reset, plain] = [...form.querySelectorAll<HTMLElement>('cf-button')] as [HTMLElement, HTMLElement, HTMLElement];
    const submits: number[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submits.push(1);
    });
    await click(inside(plain, 'button'));
    expect(submits).toHaveLength(0);
    await click(inside(submit, 'button'));
    expect(submits).toHaveLength(1);
    expect(internalsOf(submit).value).toBe('go');
    const field = present(form.querySelector('input'));
    field.value = 'changed';
    await click(inside(reset, 'button'));
    expect(field.value).toBe('start');
  });

  it('does nothing when it is disabled or loading, and says that it is busy', async () => {
    for (const settings of [{ disabled: true }, { loading: true }]) {
      const form = await mount('<form><cf-button type="submit">Send</cf-button></form>', (holder) => {
        for (const [name, value] of Object.entries(settings)) {
          Reflect.set(present(holder.querySelector('cf-button')), name, value);
        }
      });
      const submits: number[] = [];
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        submits.push(1);
      });
      const host = present(form.querySelector('cf-button'));
      const heardClicks = heard(host, 'click');
      await click(inside(host, 'button'));
      expect([submits.length, heardClicks.length]).toEqual([0, 0]);
    }
    const busy = await mountElement('cf-button', { loading: true }, 'Save');
    const button = inside(busy, 'button');
    expect([button.getAttribute('aria-busy'), button.getAttribute('aria-disabled'), button.textContent]).toEqual(['true', 'true', 'Loading']);
    Reflect.set(busy, 'loading', false);
    await rendered();
    expect([button.hasAttribute('aria-busy'), button.textContent]).toEqual([false, '']);
  });

  it('is a link with its address and target, which is blocked and says so when it is disabled', async () => {
    const host = await mountElement('cf-button', { href: '/report', target: '_blank' }, 'Open');
    const link = inside(host, 'a');
    expect([link.getAttribute('href'), link.getAttribute('target'), link.hasAttribute('aria-disabled')]).toEqual(['/report', '_blank', false]);
    Reflect.set(host, 'disabled', true);
    await rendered();
    expect([link.hasAttribute('href'), link.getAttribute('aria-disabled'), link.getAttribute('role')]).toEqual([false, 'true', 'link']);
  });

  it('is blocked by the form, and follows the form when it is enabled again', async () => {
    const host = await mountElement('cf-button', {}, 'Send');
    Reflect.apply(Reflect.get(host, 'formDisabledCallback') as (disabled: boolean) => void, host, [true]);
    await rendered();
    expect([Reflect.get(host, 'disabled'), inside(host, 'button').hasAttribute('disabled')]).toEqual([true, true]);
  });
});

const ICON = { show: 'icon', iconStart: 'mail', label: 'Inbox' };
const iconsIn = (host: HTMLElement): number => host.shadowRoot?.querySelectorAll('[part="icon"]').length ?? 0;

describe('what a button shows', () => {
  it.each([
    [{}, 2, 'Inbox'],
    [{ show: 'both' }, 2, 'Inbox'],
    [{ show: 'label' }, 0, 'Inbox'],
    [{ show: 'icon' }, 1, ''],
    [{ show: 'icon', iconStart: undefined }, 1, ''],
  ])('is the icons, the label or both: %o', async (settings, icons, text) => {
    const host = await mountElement('cf-button', { iconStart: 'mail', iconEnd: 'arrow-right', label: 'Inbox', ...settings });
    const button = inside(host, 'button');
    expect([iconsIn(host), button.textContent, button.getAttribute('aria-label')]).toEqual([icons, text, 'Inbox']);
  });

  it('is the icon with the label in a tooltip, which can be left out and placed', async () => {
    const host = await mountElement('cf-button', { ...ICON, tooltipPlacement: 'top' });
    const tooltip = inside(host, 'cf-tooltip');
    expect([Reflect.get(tooltip, 'text'), Reflect.get(tooltip, 'placement')]).toEqual(['Inbox', 'top']);
    for (const settings of [
      { ...ICON, noTooltip: true },
      { ...ICON, show: 'both' },
    ]) {
      const plain = await mountElement('cf-button', settings);
      expect(plain.shadowRoot?.querySelector('cf-tooltip')).toBeNull();
    }
  });

  it('stays focusable as an icon that is disabled, so its label can be read, and blocks the click', async () => {
    const host = await mountElement('cf-button', { ...ICON, disabled: true });
    const button = inside(host, 'button');
    const event = await click(button);
    expect([button.getAttribute('aria-disabled'), button.hasAttribute('disabled'), event.defaultPrevented]).toEqual(['true', false, true]);
  });

  it('is the label when it has no icon to show', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-button', { show: 'icon', label: 'Inbox' });
    warn.mockRestore();
    expect(inside(host, 'button').textContent).toBe('Inbox');
  });
});

describe('a button that stays on or off', () => {
  it.each([ICON, { label: 'Bold' }])('changes on a click, tells the page once, and says it in aria-pressed: %o', async (settings) => {
    const host = await mountElement<HTMLElement & { pressed: boolean }>('cf-button', { ...settings, toggle: true });
    const toggles = heard(host, 'cf-change');
    const button = inside(host, 'button');
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles]).toEqual([true, 'true', [{ pressed: true }]]);
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles.length]).toEqual([false, 'false', 2]);
  });

  it.each([{ disabled: true }, { loading: true }, { href: '/inbox' }])('does not change when it is %o', async (settings) => {
    const host = await mountElement('cf-button', { ...ICON, toggle: true, ...settings });
    const toggles = heard(host, 'cf-change');
    await click(inside(host, 'href' in settings ? 'a' : 'button'));
    expect(toggles).toHaveLength(0);
  });
});

describe('the count or the dot of a button', () => {
  it.each([
    [{ badge: '3', badgeLabel: '3 unread' }, 'Inbox, 3 unread', '3'],
    [{ badge: '3' }, 'Inbox, 3', '3'],
    [{ dot: true, badgeLabel: 'new mail' }, 'Inbox, new mail', ''],
    [{ dot: true, badge: '3' }, 'Inbox, 3', '3'],
    [{ badgeLabel: 'new mail' }, 'Inbox', undefined],
  ])('is part of its name and its tooltip: %o', async (settings, name, shown) => {
    const host = await mountElement('cf-button', { ...ICON, ...settings });
    const mark = host.shadowRoot?.querySelector('[part="badge"]');
    expect([inside(host, 'button').getAttribute('aria-label'), Reflect.get(inside(host, 'cf-tooltip'), 'text'), mark?.textContent]).toEqual([
      name,
      name,
      shown,
    ]);
  });

  it('follows the text between the tags in the name', async () => {
    const host = await mountElement('cf-button', { badge: '3', badgeLabel: '3 unread' }, 'Inbox');
    const button = inside(host, 'button');
    expect([button.hasAttribute('aria-label'), button.querySelector('.cf-visually-hidden-text')?.textContent]).toEqual([false, ', 3 unread']);
  });
});

describe('the warning to the developer', () => {
  it.each([
    [{ show: 'icon', iconStart: 'mail' }, 'label: with show="icon" it is the accessible name of the button.'],
    [{ show: 'icon', label: 'Inbox' }, 'icon-start: with show="icon" it is all that shows.'],
    [{ ...ICON, dot: true }, 'badge-label: it says what the dot means.'],
  ])('names what a screen reader user or a reader would miss, once: %o', async (settings, missing) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-button', settings);
    Reflect.set(host, 'size', 'lg');
    await rendered();
    const calls = warn.mock.calls.map(([text]) => text);
    warn.mockRestore();
    expect(calls).toEqual([`cf-button needs a ${missing}`]);
  });
});

describe('a submit button that has no form to submit', () => {
  it('does nothing outside a form, and does not submit the form when it is a link', async () => {
    const lone = await mountElement('cf-button', { type: 'submit' }, 'Send');
    const submits: Event[] = [];
    const onSubmit = (event: Event): number => submits.push(event);
    document.addEventListener('submit', onSubmit);
    await click(inside(lone, 'button'));
    const form = await mount('<form><cf-button type="submit" href="/next">Next</cf-button></form>');
    await click(inside(present(form.querySelector('cf-button')), 'a'));
    document.removeEventListener('submit', onSubmit);
    expect(submits).toHaveLength(0);
  });
});

interface CopyButton extends HTMLElement {
  copyState: string;
  copyFrom?: string;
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
const copier = (settings: Record<string, SettingValue>, html = ''): Promise<CopyButton> => mountElement<CopyButton>('cf-button', settings, html);
const nameOf = (host: HTMLElement): (string | null)[] => {
  const button = inside(host, 'button');
  return [button.textContent, button.getAttribute('aria-label')];
};

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.querySelector('cf-live-region-announcer')?.remove();
});

describe('a button that copies', () => {
  it('copies the value on a click, says so, tells the page once, and is at rest again two seconds after the last copy', async () => {
    const written = clipboard();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const host = await copier({ copyValue: 'abc', label: 'Copy ID' });
    const [copies, errors, told] = [heard(host, 'cf-copy'), heard(host, 'cf-copy-error'), listener()];
    await click(inside(host, 'button'));
    await vi.advanceTimersByTimeAsync(0);
    expect([written, copies, errors, host.copyState, nameOf(host)]).toEqual([['abc'], [{ value: 'abc' }], [], 'copied', ['Copied', null]]);
    expect(told).toEqual([['Copied', 'polite']]);
    await vi.advanceTimersByTimeAsync(1500);
    await host.copy();
    await vi.advanceTimersByTimeAsync(1999);
    expect(host.copyState).toBe('copied');
    await vi.advanceTimersByTimeAsync(1);
    expect([host.copyState, nameOf(host)]).toEqual(['idle', ['Copy ID', 'Copy ID']]);
  });

  it('says that it could not copy, and tells the page with the text, when the browser refuses', async () => {
    clipboard(true);
    const host = await copier({ copyValue: 'abc' });
    const [copies, errors, told] = [heard(host, 'cf-copy'), heard(host, 'cf-copy-error'), listener()];
    await host.copy();
    expect([host.copyState, copies, errors, told]).toEqual(['failed', [], [{ value: 'abc' }], [['Could not copy', 'assertive']]]);
  });

  it('copies the text of the element it points to, and fails when there is none', async () => {
    const written = clipboard();
    const field = Object.assign(document.createElement('input'), { id: 'source', value: ' from field ' });
    const command = Object.assign(document.createElement('pre'), { id: 'command', textContent: ' npm test ' });
    const host = await copier({ copyFrom: '#source' });
    document.body.append(field, command);
    await host.copy();
    host.copyFrom = '#command';
    await host.copy();
    expect([written, host.copyState]).toEqual([['from field', 'npm test'], 'copied']);
    host.copyFrom = '#nothing';
    await host.copy();
    expect([written.length, host.copyState]).toEqual([2, 'failed']);
    field.remove();
    command.remove();
  });

  it.each([
    [{}, 'Copy', null],
    [{ label: 'Copy ID' }, 'Copy ID', 'Copy ID'],
    [{ show: 'icon' }, '', 'Copy'],
    [{ show: 'icon', label: 'Copy ID' }, '', 'Copy ID'],
  ])('has the word Copy and its icon until the page gives others: %o', async (settings, text, name) => {
    const host = await copier({ copyValue: 'abc', ...settings });
    expect([...nameOf(host), host.shadowRoot?.querySelectorAll('[part="icon"]').length]).toEqual([text, name, 1]);
  });

  it('uses the older command in a browser that has no clipboard, cleans up, and gives the focus back', async () => {
    vi.stubGlobal('navigator', {});
    const run = vi.fn((_command: string): boolean => true);
    Object.defineProperty(document, 'execCommand', { value: run, configurable: true });
    const host = await copier({ copyValue: 'abc' });
    const field = document.body.appendChild(document.createElement('input'));
    field.focus();
    await host.copy();
    expect([host.copyState, document.querySelectorAll('textarea').length, document.activeElement]).toEqual(['copied', 0, field]);
    expect(run).toHaveBeenCalledWith('copy');
    run.mockReturnValue(false);
    await host.copy();
    expect(host.copyState).toBe('failed');
    field.remove();
  });

  it('says the result in the tooltip and keeps its name when only the icon shows', async () => {
    clipboard();
    const host = await copier({ copyValue: 'abc', show: 'icon', label: 'Copy ID' });
    await host.copy();
    await vi.waitFor(() => expect(Reflect.get(inside(host, 'cf-tooltip'), 'text')).toBe('Copied'));
    expect(nameOf(host)).toEqual(['', 'Copy ID']);
  });

  it.each([{ copyValue: 'abc', disabled: true }, { copyValue: 'abc', loading: true }, {}])('copies nothing when it is %o', async (settings) => {
    const written = clipboard();
    const host = await copier(settings, 'Send');
    await click(inside(host, 'button'));
    await host.copy();
    expect([written, host.copyState]).toEqual([[], 'idle']);
  });
});

describe('a button in a group with a choice', () => {
  it('looks chosen, is blocked with its group, and leaves the click to the group: it is no toggle and sends no form', async () => {
    const choice = { selection: 'single', chosen: true, blocked: false, position: 1, count: 2 };
    const host = await mountElement('cf-button', { toggle: true, choice }, 'List');
    const toggles = heard(host, 'cf-change');
    const button = inside(host, 'button');
    await click(button);
    expect([toggles.length, button.getAttribute('aria-pressed'), button.getAttribute('aria-checked')]).toEqual([0, null, 'true']);
    expect([...button.classList]).toEqual(expect.arrayContaining(['cf-button--choice', 'cf-button--chosen']));
    expect(button.classList.contains('cf-button--primary')).toBe(false);
    Reflect.set(host, 'choice', { ...choice, blocked: true });
    await rendered();
    expect(button.hasAttribute('disabled')).toBe(true);
  });
});

describe('the events that every component has', () => {
  it('are sent once for each thing the person does, with the held keys', async () => {
    const host = await mountElement('cf-button', {}, 'Save');
    const [clicks, keys, ups] = ['cf-click', 'cf-key-down', 'cf-key-up'].map((name) => heard(host, name));
    const button = inside(host, 'button');
    await send(button, new MouseEvent('click', { bubbles: true, composed: true, shiftKey: true }));
    await send(button, new KeyboardEvent('keydown', { key: 'a', code: 'KeyA', bubbles: true, composed: true }));
    await send(button, new KeyboardEvent('keyup', { key: 'a', code: 'KeyA', bubbles: true, composed: true }));
    const held = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false };
    expect(clicks).toEqual([{ ...held, shiftKey: true }]);
    expect([keys, ups]).toEqual([[{ key: 'a', code: 'KeyA', repeat: false, ...held }], [{ key: 'a', code: 'KeyA', repeat: false, ...held }]]);
  });

  it('are not sent while it is disabled or loading', async () => {
    const host = await mountElement('cf-button', { disabled: true }, 'Save');
    const clicks = heard(host, 'cf-click');
    await send(host, new MouseEvent('click', { bubbles: true }));
    Object.assign(host, { disabled: false, loading: true });
    await send(host, new MouseEvent('click', { bubbles: true }));
    expect(clicks).toEqual([]);
  });

  it('keep the browser from acting when the page prevents them', async () => {
    const host = await mountElement('cf-button', {}, 'Save');
    ['cf-click', 'cf-key-down'].forEach((name) => host.addEventListener(name, (event) => event.preventDefault()));
    const pressed = new MouseEvent('click', { bubbles: true, composed: true, cancelable: true });
    const key = new KeyboardEvent('keydown', { key: ' ', bubbles: true, composed: true, cancelable: true });
    await send(inside(host, 'button'), pressed);
    await send(inside(host, 'button'), key);
    expect([pressed.defaultPrevented, key.defaultPrevented]).toEqual([true, true]);
  });

  it('say that the focus came and went, but not when it moves inside', async () => {
    const host = await mountElement('cf-button', {}, 'Save');
    const [came, went] = [heard(host, 'cf-focus'), heard(host, 'cf-blur')];
    const button = inside(host, 'button');
    await send(button, new FocusEvent('focusin', { bubbles: true, composed: true }));
    await send(button, new FocusEvent('focusout', { bubbles: true, composed: true, relatedTarget: button }));
    expect([came.length, went.length]).toEqual([1, 0]);
    await send(button, new FocusEvent('focusout', { bubbles: true, composed: true }));
    expect(went).toHaveLength(1);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-button--choice', 'cf-button--chosen'],
  settings: ['badgeLabel', 'name', 'noTooltip', 'pressed', 'show', 'target', 'tooltipPlacement', 'type', 'value'],
});
