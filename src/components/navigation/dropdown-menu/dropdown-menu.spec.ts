import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove, placeBoxes } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './dropdown-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { ICON_PATHS } from '../../../shared/icon/icon-paths.ts';
import { samples } from './dropdown-menu.samples.ts';

describe('dropdown-menu', () => {
  it('renders cf-dropdown-menu with its defaults', async () => {
    const host = await mount('<cf-dropdown-menu></cf-dropdown-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Rename', value: 'rename' },
  { label: 'Remove', disabled: true },
  { label: 'Open docs', value: 'docs', href: '#docs' },
  { label: 'Delete', value: 'delete', warning: true, divider: true },
];

interface MenuHost extends HTMLElement {
  open: boolean;
  items: SettingValue[];
}

// The menu with its trigger, and the text of the item that has the focus.
async function menu(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: MenuHost; trigger: HTMLElement; list: HTMLElement; focused: () => string | undefined }> {
  const host = await mountElement<MenuHost>('cf-dropdown-menu', { label: 'Actions', items: ITEMS, ...settings });
  const focused = (): string | undefined => host.shadowRoot?.activeElement?.textContent?.trim();
  return { host, trigger: inside(host, '[part="trigger"]'), list: inside(host, '[role="menu"]'), focused };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('how a person uses a dropdown menu', () => {
  it('opens from the trigger with the arrow keys and puts the focus on the first or last item', async () => {
    const { host, trigger, focused } = await menu();
    await press(trigger, 'ArrowDown');
    expect([host.open, focused()]).toEqual([true, 'Rename']);
    await press(trigger, 'Escape');
    await press(trigger, 'ArrowUp');
    expect([host.open, focused()]).toEqual([true, 'Delete']);
    expect((await press(trigger, 'ArrowDown')).defaultPrevented).toBe(true);
  });

  it('takes the focus by key when the page has opened it already', async () => {
    const { trigger, focused } = await menu({ open: true });
    await press(trigger, 'ArrowDown');
    expect(focused()).toBe('Rename');
  });

  it('moves the focus through the items by key, wraps at both ends, and goes to the first and last', async () => {
    const { trigger, list, focused } = await menu();
    await press(trigger, 'ArrowDown');
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'End', 'Home']) {
      await press(inside(list, '[role="menuitem"]'), key);
      steps.push(focused());
    }
    expect(steps).toEqual(['Remove', 'Open docs', 'Delete', 'Rename', 'Delete', 'Delete', 'Rename']);
  });

  it('goes to the item that the typed letters start, and forgets the letters after half a second', async () => {
    const { trigger, list, focused } = await menu();
    await press(trigger, 'ArrowDown');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const item = inside(list, '[role="menuitem"]');
    await press(item, 'd');
    expect(focused()).toBe('Delete');
    await press(item, 'o');
    expect(focused()).toBe('Delete');
    vi.advanceTimersByTime(600);
    await press(item, 'o');
    expect(focused()).toBe('Open docs');
    await press(item, 'z');
    expect(focused()).toBe('Open docs');
  });

  it('closes with Escape from the trigger and from an item, and the focus goes back to the trigger', async () => {
    const { host, trigger, list } = await menu();
    await press(trigger, 'ArrowDown');
    await press(trigger, 'Escape');
    expect([host.open, host.shadowRoot?.activeElement === trigger]).toEqual([false, false]);
    await press(trigger, 'ArrowDown');
    await press(inside(list, '[role="menuitem"]'), 'Escape');
    expect([host.open, host.shadowRoot?.activeElement === trigger]).toEqual([false, true]);
  });

  it('closes with Tab and leaves the focus alone, and closes when the focus or a press goes outside', async () => {
    const { host, trigger, list } = await menu();
    const item = inside(list, '[role="menuitem"]');
    await press(trigger, 'ArrowDown');
    expect((await press(item, 'Tab')).defaultPrevented).toBe(false);
    expect(host.open).toBe(false);
    await click(trigger);
    await leave(item, trigger);
    expect(host.open).toBe(true);
    await leave(item, document.body);
    expect(host.open).toBe(false);
    await click(trigger);
    await point(inside(host, '[part="menu"]'), 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
  });
});

describe('what a dropdown menu tells the page', () => {
  it('tells the page the value of the chosen item once, closes, and puts the focus on the trigger', async () => {
    const { host, trigger, list } = await menu();
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    await click(present(allInside(list, '[role="menuitem"]')[0]));
    expect([chosen, host.open, host.shadowRoot?.activeElement === trigger]).toEqual([[{ value: 'rename' }], false, true]);
    host.items = [{ label: 'Archive' }];
    await click(trigger);
    await click(inside(list, '[role="menuitem"]'));
    expect(chosen).toEqual([{ value: 'rename' }, { value: 'Archive' }]);
  });

  it('says nothing and stays open when a disabled item is clicked', async () => {
    const { host, trigger, list } = await menu();
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    const disabled = present(allInside(list, '[role="menuitem"]')[1]);
    expect(disabled.getAttribute('aria-disabled')).toBe('true');
    expect((await click(disabled)).defaultPrevented).toBe(true);
    expect([chosen, host.open]).toEqual([[], true]);
  });

  it('shows an item with a link as a link, and a space on it follows the link', async () => {
    const { host, trigger, list } = await menu();
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    const link = inside(list, 'a[role="menuitem"]');
    expect(link.getAttribute('href')).toBe('#docs');
    const clicks = heard(link, 'click');
    await press(link, ' ');
    expect([clicks.length, chosen]).toEqual([1, [{ value: 'docs' }]]);
    expect(host.open).toBe(false);
  });
});

const VIEW = [
  { label: 'Print', shortcut: 'Ctrl+P' },
  { label: 'Totals', value: 'totals', type: 'checkbox', heading: 'Columns' },
  { label: 'Notes', value: 'notes', type: 'checkbox', checked: true },
  { label: 'Newest', value: 'newest', type: 'radio', checked: true, heading: 'Order', divider: true },
  { label: 'Oldest', value: 'oldest', type: 'radio' },
  { label: 'Small', value: 'small', type: 'radio', checked: true, divider: true },
];
const checked = (host: HTMLElement): string[] => textsOf(host, '[role^="menuitem"][aria-checked="true"]');

describe('the groups and the checked items of a dropdown menu', () => {
  it('puts the items from a heading to the next heading or line in a group with that name', async () => {
    const { host } = await menu({ items: VIEW });
    const groups = allInside(host, '[role="group"]').map((group) => [
      group.getAttribute('aria-label'),
      [...group.querySelectorAll('[role^="menuitem"]')].map((item) => item.textContent),
    ]);
    expect(groups).toEqual([
      ['Columns', ['Totals', 'Notes']],
      ['Order', ['Newest', 'Oldest']],
    ]);
    expect(allInside(host, '[role="separator"]')).toHaveLength(2);
    expect(inside(host, '[role="menuitem"]').textContent).toBe('Print Ctrl+P');
  });

  it('checks and clears a checkbox, tells the page which, and stays open for the next one', async () => {
    const { host, trigger } = await menu({ items: VIEW });
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    for (const item of allInside(host, '[role="menuitemcheckbox"]')) {
      await click(item);
    }
    expect([chosen, checked(host), host.open]).toEqual([
      [
        { value: 'totals', checked: true },
        { value: 'notes', checked: false },
      ],
      ['Totals', 'Newest', 'Small'],
      true,
    ]);
    expect(VIEW[1]).not.toHaveProperty('checked');
  });

  it('moves the dot to the chosen radio inside its own group only, and closes', async () => {
    const { host, trigger } = await menu({ items: VIEW });
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    await click(present(allInside(host, '[role="menuitemradio"]')[1]));
    expect([chosen, checked(host), host.open]).toEqual([[{ value: 'oldest', checked: true }], ['Notes', 'Oldest', 'Small'], false]);
  });

  it('leads the keys and the typed letters to the items that a person checks', async () => {
    const { trigger, list, focused } = await menu({ items: VIEW });
    await press(trigger, 'ArrowDown');
    await press(list, 'ArrowDown');
    expect(focused()).toBe('Totals');
    await press(list, 'o');
    expect(focused()).toBe('Oldest');
  });
});

const NESTED = [
  { label: 'Open', value: 'open' },
  {
    label: 'Export as',
    children: [
      { label: 'PDF', value: 'pdf' },
      { label: 'Word', value: 'word' },
    ],
  },
  { label: 'Move to', children: [{ label: 'Archive' }] },
  { label: 'Share', disabled: true, children: [{ label: 'Mail' }] },
];
const openSubmenus = (host: HTMLElement): string[] => textsOf(host, '[aria-expanded="true"]:not([part="trigger"])');

describe('the submenus of a dropdown menu', () => {
  it('opens with Right, closes with Left and with Escape, and the focus goes in and back', async () => {
    const { host, trigger, list, focused } = await menu({ items: NESTED });
    await press(trigger, 'ArrowDown');
    const steps: Array<[string | undefined, string[]]> = [];
    for (const key of ['ArrowRight', 'ArrowDown', 'ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Escape', 'ArrowDown']) {
      await press(list, key);
      steps.push([focused(), openSubmenus(host)]);
    }
    const closed: string[] = [];
    expect(steps).toEqual([
      ['Open', closed],
      ['Export as', closed],
      ['PDF', ['Export as']],
      ['Word', ['Export as']],
      ['PDF', ['Export as']],
      ['Export as', closed],
      ['PDF', ['Export as']],
      ['Export as', closed],
      ['Move to', closed],
    ]);
    expect(host.open).toBe(true);
  });

  it('opens by a click, says what a person chose in it, and closes the whole menu', async () => {
    const { host, trigger, focused } = await menu({ items: NESTED });
    const chosen = heard(host, 'cf-select');
    await click(trigger);
    await click(inside(host, '#item-1'));
    expect(focused()).toBe('PDF');
    await click(inside(host, '#item-1-1'));
    expect([chosen, host.open, openSubmenus(host)]).toEqual([[{ value: 'word' }], false, []]);
  });

  it('opens when the mouse rests on its item, and the next one closes it and takes the focus out of it', async () => {
    const { host, trigger, focused } = await menu({ items: NESTED });
    await click(trigger);
    await click(inside(host, '#item-1'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-2'), 'pointerenter', { pointerType: 'mouse' });
    expect(openSubmenus(host)).toEqual(['Export as']);
    vi.advanceTimersByTime(250);
    await rendered();
    expect([openSubmenus(host), focused()]).toEqual([['Move to'], 'Export as']);
  });

  it('keeps a submenu open when the mouse rests on the item that already opened it', async () => {
    const { host, trigger } = await menu({ items: NESTED });
    await click(trigger);
    await click(inside(host, '#item-1'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-1'), 'pointerenter', { pointerType: 'mouse' });
    vi.advanceTimersByTime(250);
    await rendered();
    expect(openSubmenus(host)).toEqual(['Export as']);
  });

  it('moves the focus into a submenu that the mouse opened when Right is pressed on its item', async () => {
    const { host, trigger, list, focused } = await menu({ items: NESTED });
    await press(trigger, 'ArrowDown');
    await press(list, 'ArrowDown');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-1'), 'pointerenter', { pointerType: 'mouse' });
    vi.advanceTimersByTime(250);
    await rendered();
    expect([openSubmenus(host), focused()]).toEqual([['Export as'], 'Export as']);
    await press(list, 'ArrowRight');
    expect(focused()).toBe('PDF');
  });

  it('does not open because a finger passes over its item', async () => {
    const { host, trigger } = await menu({ items: NESTED });
    await click(trigger);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-1'), 'pointerenter', { pointerType: 'touch' });
    vi.advanceTimersByTime(250);
    await rendered();
    expect(openSubmenus(host)).toEqual([]);
  });

  it('stays open when the mouse crosses another item on its way into it', async () => {
    const { host, trigger } = await menu({ items: NESTED });
    await click(trigger);
    await click(inside(host, '#item-1'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-2'), 'pointerenter', { pointerType: 'mouse' });
    await point(inside(host, '#submenu-1'), 'pointerenter', { pointerType: 'mouse' });
    vi.advanceTimersByTime(250);
    await rendered();
    expect(openSubmenus(host)).toEqual(['Export as']);
  });

  it('opens on the side that has room', async () => {
    const { restore } = placeBoxes({ '#item-1': [600, 100, 200, 40], '#submenu-1': [0, 0, 250, 120] }, 820);
    try {
      const { host, trigger, list } = await menu({ items: NESTED });
      await press(trigger, 'ArrowDown');
      await press(list, 'ArrowDown');
      await press(list, 'ArrowRight');
      await rendered();
      expect(inside(host, '#submenu-1').classList.contains('cf-dropdown-menu__submenu--before')).toBe(true);
    } finally {
      restore();
    }
  });

  it('does not open the submenu of a disabled item', async () => {
    const { host } = await menu({ items: NESTED });
    expect([inside(host, '#item-3').hasAttribute('aria-haspopup'), allInside(host, '#submenu-3')]).toEqual([false, []]);
  });
});

describe('what a screen reader is told by a dropdown menu', () => {
  it('says whether the menu is open, which list it controls, and what names it', async () => {
    const { host, trigger, list } = await menu();
    expect([trigger.getAttribute('aria-haspopup'), trigger.getAttribute('aria-expanded')]).toEqual(['menu', 'false']);
    expect(trigger.getAttribute('aria-controls')).toBe(list.id);
    expect(list.getAttribute('aria-labelledby')).toBe(trigger.id);
    await click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    await click(trigger);
    expect([host.open, trigger.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect([textsOf(host, '[part="trigger"]'), trigger.hasAttribute('aria-label')]).toEqual([['Actions'], false]);
    expect(allInside(host, '[role="separator"]')).toHaveLength(1);
    expect(inside(host, '.cf-dropdown-menu__item--warning').textContent).toBe('Delete');
    const icon = await menu({ show: 'icon' });
    expect([icon.trigger.getAttribute('aria-label'), textsOf(icon.host, '[part="trigger"] span')]).toEqual(['Actions', []]);
  });
});

describe('what the settings of a dropdown menu change', () => {
  it('cannot be opened by click or key while disabled, and opens with no items to an empty list', async () => {
    const off = await menu({ disabled: true });
    await click(off.trigger);
    await press(off.trigger, 'ArrowDown');
    expect([off.host.open, off.trigger.hasAttribute('disabled')]).toEqual([false, true]);
    const { host, trigger, list } = await menu({ items: [] });
    await press(trigger, 'ArrowDown');
    expect([host.open, allInside(host, '[role="menuitem"]')]).toEqual([true, []]);
    await press(list, 'ArrowDown');
    await press(list, 'End');
    expect(host.open).toBe(true);
  });
});

const openMenu = async (): Promise<HTMLElement> => {
  const host = await mount<HTMLElement & { items: { label: string }[] }>('<cf-dropdown-menu label="Actions" open></cf-dropdown-menu>');
  host.items = [{ label: 'Rename' }, { label: 'Remove' }];
  return host;
};

// The gap between the button and the menu, which the styles state and a page without styles does not have.
const withGap = (host: HTMLElement): void => {
  inside(host, '.cf-dropdown-menu__menu').style.setProperty('--_gap', '4px');
};

describe('where a dropdown menu opens', () => {
  it.each([
    { where: 'near the top of the window, with room below', top: 100, above: false },
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ top, above }) => {
    expect(await opensAbove(openMenu, top, { surface: 'cf-dropdown-menu__menu', above: 'cf-dropdown-menu--above' })).toBe(above);
  });

  // A menu near the bottom of the window, drawn below its trigger as it is before the page has moved it. There is room for the menu, but not for the gap too.
  const AT_THE_BOTTOM = {
    '.cf-button': [16, 638, 100, 40],
    '.cf-dropdown-menu__menu': [16, 682, 249, 120],
    '.cf-dropdown-menu': [16, 638, 100, 40],
  } as const;

  it('stays above when the window changes size again, before and after the page has drawn it there', async () => {
    const { places, restore } = placeBoxes({ '.cf-button': [16, 0, 100, 40], '.cf-dropdown-menu__menu': [16, 44, 249, 120] });
    try {
      const host = await openMenu();
      withGap(host);
      Object.assign(places, AT_THE_BOTTOM);
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await rendered();
      expect(allInside(host, '.cf-dropdown-menu--above')).toHaveLength(1);
      places['.cf-dropdown-menu__menu'] = [16, 514, 249, 120];
      await send(window, new Event('resize'));
      expect(allInside(host, '.cf-dropdown-menu--above')).toHaveLength(1);
    } finally {
      restore();
    }
  });

  it('moves the focus into the menu only once the menu is on its side, so that the page does not scroll to the place it leaves', async () => {
    const { restore } = placeBoxes({ ...AT_THE_BOTTOM });
    try {
      const host = await mountElement('cf-dropdown-menu', { items: ITEMS });
      withGap(host);
      const sides: number[] = [];
      host.shadowRoot?.addEventListener('focusin', (event) => {
        if (event.target !== inside(host, '[part="trigger"]')) {
          sides.push(allInside(host, '.cf-dropdown-menu--above').length);
        }
      });
      await click(inside(host, '[part="trigger"]'));
      await rendered();
      expect(sides).toEqual([1]);
    } finally {
      restore();
    }
  });

  it('lines the open menu up again when its size, the size of its trigger or the window changes, and not after it closes', async () => {
    const resized = mockResizes();
    const { places, restore } = placeBoxes({ '.cf-button': [16, 0, 300, 40], '.cf-dropdown-menu__menu': [16, 44, 249, 120] });
    try {
      const host = await openMenu();
      Reflect.set(host, 'align', 'end');
      await rendered();
      const atEnd = (): boolean => allInside(host, '.cf-dropdown-menu--end').length === 1;
      expect(atEnd()).toBe(true);
      places['.cf-button'] = [16, 0, 195, 40];
      await resized();
      expect(atEnd()).toBe(false);
      places['.cf-button'] = [400, 0, 195, 40];
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
      Reflect.set(host, 'open', false);
      await rendered();
      places['.cf-button'] = [16, 0, 195, 40];
      await resized();
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
    } finally {
      restore();
      vi.unstubAllGlobals();
    }
  });
});

// The markup of an icon as the page holds it, so that the one drawn and the one expected are written the same way.
const markup = (name: keyof typeof ICON_PATHS): string => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.innerHTML = ICON_PATHS[name];
  return svg.innerHTML;
};

// The icons of the button by name, and its words.
const shown = (host: HTMLElement): string => {
  const names = (['menu', 'close', 'person', 'chevron-down', 'more-horizontal'] as const).map((name) => [name, markup(name)]);
  const icons = allInside(host, '[part="trigger"] svg').map((svg) => names.find(([, drawn]) => drawn === svg.innerHTML)?.[0]);
  return [...icons, ...textsOf(host, '[part="trigger"] span')].join(' ');
};

describe('the button of a dropdown menu', () => {
  it('shows the icon, the label and the chevron, or only one of them', async () => {
    const { host } = await menu({ iconStart: 'person', open: true });
    const seen = [shown(host)];
    for (const settings of [{ show: 'icon' }, { iconStart: undefined }, { show: 'label', iconStart: 'person' }]) {
      Object.assign(host, settings);
      await rendered();
      seen.push(shown(host));
    }
    expect(seen).toEqual(['person chevron-down Actions', 'person', 'more-horizontal', 'Actions']);
  });

  it('with the menu icon is named Menu, and shows a cross while the menu is open', async () => {
    const { host, trigger } = await menu({ iconStart: 'menu', label: undefined });
    expect(shown(host)).toBe('menu Menu');
    await click(trigger);
    expect(shown(host)).toBe('close Menu');
    await press(trigger, 'Escape');
    expect(shown(host)).toBe('menu Menu');
  });
});

describe('what opens a dropdown menu, when the page gives it', () => {
  const GIVEN = '<span slot="trigger">Jordan Rivera</span><p slot="header">Records team</p>';
  const given = async (settings: Record<string, SettingValue> = {}): Promise<{ host: HTMLElement; trigger: HTMLElement }> => {
    const host = await mount(`<cf-dropdown-menu>${GIVEN}</cf-dropdown-menu>`);
    Object.assign(host, { items: ITEMS, ...settings });
    await rendered();
    return { host, trigger: inside(host, '[part="trigger"]') };
  };

  it('puts what the page gives in the button, in place of the label, the icon and the chevron', async () => {
    const { trigger } = await given();
    expect([...trigger.children].map((child) => `${child.localName} ${child.getAttribute('name')}`)).toEqual(['slot trigger']);
  });

  it('names the button by the label when there is one, and by what it holds when there is none', async () => {
    const { host, trigger } = await given();
    const names = [trigger.getAttribute('aria-label')];
    Object.assign(host, { label: 'Account' });
    await rendered();
    expect([...names, trigger.getAttribute('aria-label')]).toEqual([null, 'Account']);
  });

  it('draws a plain button without the frame, the fill and the padding of a button', async () => {
    const { trigger } = await given({ variant: 'plain' });
    expect([...trigger.classList]).toEqual(['cf-button', 'cf-dropdown-menu__trigger--plain']);
  });

  it('shows what the page gives above the list, and nothing there without it', async () => {
    const { host, trigger } = await given({ open: true });
    const header = inside(host, '[part="header"]');
    const list = inside(host, '[role="menu"]');
    expect([header.firstElementChild?.getAttribute('name'), header.nextElementSibling === list, list.id]).toEqual([
      'header',
      true,
      trigger.getAttribute('aria-controls'),
    ]);
    host.querySelector('[slot="header"]')?.remove();
    await rendered();
    expect(allInside(host, '[part="header"]')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-dropdown-menu--above',
    'cf-dropdown-menu__submenu--open',
    'cf-dropdown-menu__submenu--before',
    'cf-dropdown-menu__submenu--inside',
    'cf-dropdown-menu__submenu--up',
  ],
});
