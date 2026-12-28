import * as fc from 'fast-check';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../button/button.tsx';
import '../button-group/button-group.tsx';
import '../../inputs/search-input/search-input.tsx';
import '../../navigation/dropdown-menu/dropdown-menu.tsx';
import './toolbar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { present } from '../../../../spec-support/present.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { inside } from '../../../../spec-support/user.ts';
import { samples } from './toolbar.samples.ts';
import { menuItemsOf, needsKey, unitsWithoutRoom, wayOf } from './toolbar.helpers.ts';
import type { Unit } from './toolbar.helpers.ts';

const FOUR = '<button id="a">One</button><button id="b" disabled>Two</button><hr><button id="c">Three</button><button id="d">Four</button>';

const settle = async (): Promise<void> => {
  for (let turn = 0; turn < 4; turn += 1) {
    await rendered();
  }
};
async function bar(html = FOUR, settings: Record<string, SettingValue> = {}): Promise<HTMLElement> {
  const host = await mountElement('cf-toolbar', { label: 'Tools', ...settings }, html);
  await settle();
  return host;
}
const byId = (host: HTMLElement, id: string): HTMLElement => present(host.querySelector<HTMLElement>(`#${id}`));
const stops = (host: HTMLElement): Array<string | null> => [...host.querySelectorAll('button')].map((one) => one.getAttribute('tabindex'));
const press = async (from: HTMLElement, key: string, more: KeyboardEventInit = {}): Promise<KeyboardEvent> => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true, ...more });
  from.dispatchEvent(event);
  await rendered();
  return event;
};
// Every control is 100 pixels wide, a line is 1, and the bar as wide as given.
const mockWidths = (room: () => number): void => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function box(this: HTMLElement) {
    return new DOMRect(0, 0, this.localName === 'hr' ? 1 : 100, 40);
  });
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(40);
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(room);
};
const hiddenIn = (host: HTMLElement): string[] => [...host.querySelectorAll('[data-no-room]')].map((one) => one.id || one.localName);
const more = (host: HTMLElement): HTMLElement => inside(host, '[part="more"]');
const labels = (host: HTMLElement): string[] => (Reflect.get(more(host), 'items') as Array<{ label: string }>).map(({ label }) => label);

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('a toolbar', () => {
  it('has the role, the name and the direction, and turns its lines with it', async () => {
    const host = await bar();
    const inner = inside(host, '[part="bar"]');
    const said = (): Array<string | null> => ['role', 'aria-label', 'aria-orientation'].map((name) => inner.getAttribute(name));
    const line = present(host.querySelector('hr'));
    expect([said(), line.getAttribute('aria-orientation')]).toEqual([['toolbar', 'Tools', 'horizontal'], 'vertical']);
    Reflect.set(host, 'orientation', 'vertical');
    await settle();
    expect([said(), line.getAttribute('aria-orientation')]).toEqual([['toolbar', 'Tools', 'vertical'], 'horizontal']);
  });

  it('is one Tab stop, and the arrow keys, Home and End move it, skip a disabled control, and wrap', async () => {
    const host = await bar();
    expect(stops(host)).toEqual(['0', '-1', '-1', '-1']);
    const seen: string[] = [];
    let at = byId(host, 'a');
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'Home', 'End']) {
      expect((await press(at, key)).defaultPrevented).toBe(true);
      at = document.activeElement as HTMLElement;
      seen.push(at.id);
    }
    expect(seen).toEqual(['c', 'd', 'a', 'd', 'a', 'd']);
    expect(stops(host)).toEqual(['-1', '-1', '-1', '0']);
  });

  it('leaves the arrows across the bar, keys with Ctrl, and keys that a control has used', async () => {
    const host = await bar();
    const a = byId(host, 'a');
    a.addEventListener('keydown', (event) => event.key === 'End' && event.preventDefault());
    a.focus();
    await press(a, 'ArrowDown');
    await press(a, 'ArrowRight', { ctrlKey: true });
    await press(a, 'End');
    expect(document.activeElement).toBe(a);
  });

  it('goes down with the up and down keys, and the other way around on a right-to-left page', async () => {
    const down = await bar(FOUR, { orientation: 'vertical' });
    await press(byId(down, 'a'), 'ArrowDown');
    expect(document.activeElement).toBe(byId(down, 'c'));
    const host = await bar();
    host.style.direction = 'rtl';
    await press(byId(host, 'a'), 'ArrowLeft');
    expect(document.activeElement).toBe(byId(host, 'c'));
  });

  it('gives the Tab stop to a control that takes the focus, and to another when that one becomes disabled', async () => {
    const host = await bar();
    byId(host, 'c').dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    expect(stops(host)).toEqual(['-1', '-1', '0', '-1']);
    byId(host, 'c').setAttribute('disabled', '');
    await settle();
    expect(stops(host).filter((stop) => stop === '0')).toHaveLength(1);
    expect(stops(host)[2]).toBe('-1');
  });

  it('goes through a group of buttons one by one, and moving does not choose', async () => {
    const host = await bar(
      '<cf-button-group selection="single" value="x"><cf-button id="x" value="x">X</cf-button><cf-button id="y" value="y">Y</cf-button></cf-button-group><button id="z">Z</button>',
    );
    const seen: string[] = [];
    let at = byId(host, 'x');
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowRight']) {
      await press(at, key);
      at = document.activeElement as HTMLElement;
      seen.push(at.id);
    }
    expect(seen).toEqual(['y', 'z', 'x']);
    expect(Reflect.get(present(host.querySelector('cf-button-group')), 'value')).toBe('x');
  });

  it('moves the buttons without room into the menu, from the end, and takes them back', async () => {
    let room = 1000;
    mockWidths(() => room);
    const resize = mockResizes();
    const host = await bar();
    expect([hiddenIn(host), more(host).classList.contains('cf-toolbar__more--off')]).toEqual([[], true]);
    room = 300;
    await resize();
    await settle();
    expect([hiddenIn(host), labels(host)]).toEqual([
      ['hr', 'c', 'd'],
      ['Three', 'Four'],
    ]);
    expect(more(host).classList.contains('cf-toolbar__more--off')).toBe(false);
    room = 1000;
    await resize();
    await settle();
    expect([hiddenIn(host), labels(host)]).toEqual([[], []]);
  });

  it('clicks the button of the item that is chosen, and keeps the event of the menu to itself', async () => {
    mockWidths(() => 300);
    const host = await bar();
    const [clicked, chosen] = [vi.fn(), vi.fn()];
    byId(host, 'd').addEventListener('click', clicked);
    host.addEventListener('cf-select', chosen);
    for (const value of ['1', '9']) {
      more(host).dispatchEvent(new CustomEvent('cf-select', { detail: { value }, bubbles: true, composed: true }));
    }
    expect([clicked.mock.calls.length, chosen.mock.calls.length]).toEqual([1, 0]);
  });

  it('gives the focus to the menu when the button that had it moves there', async () => {
    let room = 1000;
    mockWidths(() => room);
    const resize = mockResizes();
    const host = await bar();
    byId(host, 'd').focus();
    byId(host, 'd').dispatchEvent(new FocusEvent('focusin', { bubbles: true, composed: true }));
    vi.spyOn(host, 'matches').mockReturnValue(true);
    room = 300;
    await resize();
    await settle();
    expect(document.activeElement).toBe(host);
    expect(inside(more(host), 'button').getAttribute('tabindex')).toBe('0');
  });

  it('takes a control that the page adds, and works again after it was moved on the page', async () => {
    const host = await bar('<button id="a">One</button>');
    const place = document.createElement('div');
    document.body.append(place);
    place.append(host);
    host.insertAdjacentHTML('beforeend', '<button id="b">Two</button>');
    await settle();
    expect(stops(host)).toEqual(['0', '-1']);
    await press(byId(host, 'a'), 'ArrowRight');
    expect(document.activeElement).toBe(byId(host, 'b'));
  });

  it('does nothing and does not fail with no control to go to', async () => {
    const host = await bar('<button id="a" disabled>One</button>');
    expect((await press(byId(host, 'a'), 'Home')).defaultPrevented).toBe(false);
  });
});

const unit = fc.record({ width: fc.integer({ min: 1, max: 300 }), kind: fc.constantFrom<Unit['kind']>('fixed', 'movable', 'line') });

describe('what has no room', () => {
  it('leaves no line at an end or beside another one, hides no field, and fills the room or has no button left', async () => {
    await fc.assert(
      fc.property(fc.array(unit, { maxLength: 12 }), fc.integer({ min: 0, max: 1500 }), (units, width) => {
        const hidden = unitsWithoutRoom(units, { width, gap: 8, more: 40 });
        const shown = units.filter((_, index) => !hidden.has(index));
        const kinds = shown.map(({ kind }) => kind);
        expect(kinds.join(' ')).not.toMatch(/^line|line$|line line/);
        expect(units.some(({ kind }, index) => kind === 'fixed' && hidden.has(index))).toBe(false);
        const isMoved = units.some(({ kind }, index) => kind === 'movable' && hidden.has(index));
        const total = shown.reduce((sum, one) => sum + one.width + 8, isMoved ? 40 : -8);
        expect(total <= width || !kinds.includes('movable')).toBe(true);
      }),
    );
  });
});

const field = (html: string): Element => {
  document.body.innerHTML = html;
  return present(document.body.querySelector('[data-at]'));
};
const made = (html: string, settings: Record<string, SettingValue | object> = {}): HTMLElement => {
  const holder = document.createElement('div');
  holder.innerHTML = html;
  return Object.assign(present(holder.querySelector('button')), settings);
};

describe('the keys', () => {
  it('belong to an open menu and to a text until its end, and else to the bar', () => {
    const text = field('<input data-at value="abc">') as HTMLInputElement;
    text.setSelectionRange(3, 3);
    expect([needsKey(text, 'next', false), needsKey(text, 'before', false), needsKey(text, 'first', false)]).toEqual([false, true, true]);
    text.setSelectionRange(0, 3);
    expect([needsKey(text, 'next', false), needsKey(text, 'next', true)]).toEqual([true, false]);
    expect(needsKey(field('<div role="menu"><button data-at></button></div>'), 'next', false)).toBe(true);
    expect(needsKey(field('<button data-at aria-expanded="true"></button>'), 'next', false)).toBe(true);
    const list = field('<select data-at></select>');
    expect([needsKey(list, 'next', false), needsKey(list, 'last', false)]).toEqual([false, true]);
    expect(needsKey(field('<div data-at contenteditable></div>'), 'next', false)).toBe(false);
    expect(wayOf('a', false, false)).toBeNull();
  });

  it('go to a menu whose items keep the name, the picture and the state of the buttons', () => {
    const choice = { selection: 'single', chosen: true, blocked: false, position: 1, count: 1 };
    const items = menuItemsOf([
      [made('<button> Copy </button>', { iconStart: 'copy' }), made('<button disabled aria-label="Bold" aria-pressed="true">B</button>')],
      [made('<button></button>', { label: 'Draw', toggle: true, pressed: false }), made('<button>List</button>', { choice })],
      [made('<button>Delete</button>', { variant: 'destructive' }), made('<button>Open</button>', { choice: { ...choice, selection: 'multiple' } })],
    ]);
    expect(items.map(({ label, value, divider }) => [label, value, divider])).toEqual([
      ['Copy', '0', false],
      ['Bold', '1', false],
      ['Draw', '2', true],
      ['List', '3', false],
      ['Delete', '4', true],
      ['Open', '5', false],
    ]);
    expect(items.map(({ type, checked }) => [type, checked])).toEqual([
      [undefined, undefined],
      ['checkbox', true],
      ['checkbox', false],
      ['radio', true],
      [undefined, undefined],
      ['checkbox', true],
    ]);
    expect([items[0]?.icon, items[1]?.disabled, items[4]?.warning]).toEqual(['copy', true, true]);
  });
});

checkContract(import.meta.dirname, samples);
