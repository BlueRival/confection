import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import type { Place } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, click, heard, inside, leave, point, press, textsOf } from '../../../../spec-support/user.ts';
import './menubar.tsx';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './menubar.samples.ts';

const MENUS = [
  {
    label: 'File',
    children: [
      { label: 'New', value: 'new' },
      { label: 'Export as', children: [{ label: 'PDF', value: 'pdf' }, { label: 'Word' }] },
      { label: 'Delete', disabled: true },
    ],
  },
  { label: 'Edit', children: [{ label: 'Undo' }, { label: 'Find' }] },
  {
    label: 'Help',
    children: [
      { label: 'Guide', href: '#guide' },
      { label: 'Share', disabled: true, children: [{ label: 'Mail' }] },
    ],
  },
];

// A bar, and what a person sees and does: the entry that has the focus, the names of the open menus, and a key pressed where the focus is.
async function bar() {
  const host = await mountElement('cf-menubar', { items: MENUS, label: 'Document' }, '');
  const active = (): HTMLElement => {
    const found = host.shadowRoot?.activeElement;
    if (!(found instanceof HTMLElement)) {
      throw new Error('Nothing in the bar has the focus');
    }
    return found;
  };
  const focused = (): string | undefined =>
    active()
      .textContent?.trim()
      .replace(/(Export as).*/, '$1');
  const opened = (): string[] => textsOf(host, '[aria-expanded="true"]');
  const keys = async (...list: string[]): Promise<void> => {
    for (const key of list) {
      await press(active(), key);
    }
  };
  const name = (label: string): HTMLElement => {
    const found = allInside(host, '[role="menuitem"]').find((one) => one.textContent?.trim() === label);
    if (!found) {
      throw new Error(`The bar has no ${label}`);
    }
    return found;
  };
  name('File').focus();
  return { host, focused, opened, keys, name };
}

afterEach(() => {
  vi.useRealTimers();
});

const over = (target: HTMLElement) => point(target, 'pointerenter', { pointerType: 'mouse' });

const rest = async (): Promise<void> => {
  vi.advanceTimersByTime(200);
  await rendered();
};

describe('menubar', () => {
  it('renders cf-menubar with its defaults', async () => {
    const host = await mount('<cf-menubar></cf-menubar>');
    expect(inside(host, '[role="menubar"]').getAttribute('aria-label')).toBe('Commands');
  });

  it('is one stop of the Tab key, at the name used last', async () => {
    const { host, focused, opened, keys } = await bar();
    const stops = () => textsOf(host, '[tabindex="0"]');
    expect(stops()).toEqual(['File']);
    await keys('ArrowRight');
    expect([stops(), focused(), opened()]).toEqual([['Edit'], 'Edit', []]);
    await keys('ArrowRight', 'ArrowRight');
    expect(focused()).toBe('File');
    await keys('End');
    expect(focused()).toBe('Help');
  });

  it('opens a menu at its first item by Down and at its last by Up, and moves around it', async () => {
    const { focused, opened, keys } = await bar();
    await keys('ArrowDown');
    expect([opened(), focused()]).toEqual([['File'], 'New']);
    await keys('ArrowUp');
    expect(focused()).toBe('Delete');
    await keys('Escape');
    expect([opened(), focused()]).toEqual([[], 'File']);
    await keys('ArrowUp');
    expect([opened(), focused()]).toEqual([['File'], 'Delete']);
    await keys('e');
    expect(focused()).toBe('Export as');
  });

  it('opens the menu of a name found by its letter while another menu is open, and follows a link with Space', async () => {
    const { name, focused, opened, keys } = await bar();
    await keys('ArrowDown', 'ArrowRight', 'h');
    expect([opened(), focused()]).toEqual([['Help'], 'Help']);
    const clicks = heard(name('Guide'), 'click');
    await keys('ArrowDown', ' ');
    expect(clicks).toHaveLength(1);
  });

  it('opens a submenu by Right, and closes only the submenu by Left and by Escape', async () => {
    const { focused, opened, keys } = await bar();
    for (const back of ['ArrowLeft', 'Escape']) {
      await keys('Home', 'ArrowDown', 'ArrowDown', 'ArrowRight');
      expect([opened(), focused()]).toEqual([['File', 'Export as'], 'PDF']);
      await keys('ArrowUp');
      expect(focused()).toBe('Word');
      await keys(back);
      expect([opened(), focused()]).toEqual([['File'], 'Export as']);
      await keys('Escape');
    }
  });

  it('goes to the next or the previous menu from an item, and leaves the focus on its name', async () => {
    const { focused, opened, keys } = await bar();
    await keys('ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowRight');
    expect([opened(), focused()]).toEqual([['Edit'], 'Edit']);
    await keys('ArrowDown', 'ArrowLeft');
    expect([opened(), focused()]).toEqual([['File'], 'File']);
    await keys('h');
    expect([opened(), focused()]).toEqual([['Help'], 'Help']);
  });

  it('says what was chosen, closes, and returns the focus to the name of the menu', async () => {
    const { host, focused, opened, keys, name } = await bar();
    const chosen = heard(host, 'cf-select');
    await keys('ArrowDown', 'ArrowDown', 'ArrowRight');
    await click(name('Word'));
    expect([chosen, opened(), focused()]).toEqual([[{ value: 'Word' }], [], 'File']);
    await keys('End', 'ArrowDown', ' ');
    expect(chosen).toEqual([{ value: 'Word' }, { value: 'Guide' }]);
  });

  it('does nothing for an item that is disabled, with or without a submenu', async () => {
    const { host, opened, keys, name } = await bar();
    const chosen = heard(host, 'cf-select');
    await keys('ArrowUp');
    await click(name('Delete'));
    expect([chosen, opened()]).toEqual([[], ['File']]);
    await keys('ArrowLeft', 'ArrowUp');
    await click(name('Share'));
    expect([chosen, opened(), allInside(host, '#submenu-2-1')]).toEqual([[], ['Help'], []]);
  });

  it('checks an item of a menu and a radio of a submenu', async () => {
    const zoom = [
      { label: 'Full size', value: 'full', type: 'radio', checked: true },
      { label: 'Half size', value: 'half', type: 'radio' },
    ];
    const menus = [
      {
        label: 'View',
        children: [
          { label: 'Ruler', value: 'ruler', type: 'checkbox' },
          { label: 'Zoom', children: zoom },
        ],
      },
    ];
    const host = await mountElement('cf-menubar', { items: menus }, '');
    const chosen = heard(host, 'cf-select');
    const checked = (): string[] => textsOf(host, '[aria-checked="true"]');
    await click(inside(host, '#name-0'));
    await click(inside(host, '#item-0-0'));
    expect([checked(), textsOf(host, '[aria-expanded="true"]')]).toEqual([['Ruler', 'Full size'], ['View']]);
    await click(inside(host, '#item-0-1-1'));
    expect([checked(), textsOf(host, '[aria-expanded="true"]')]).toEqual([['Ruler', 'Half size'], []]);
    expect(chosen).toEqual([
      { value: 'ruler', checked: true },
      { value: 'half', checked: true },
    ]);
  });

  it('opens and closes a menu by a click, and then follows a mouse along the bar but not a finger', async () => {
    const { opened, focused, name } = await bar();
    await point(name('Edit'), 'pointerenter', { pointerType: 'mouse' });
    expect(opened()).toEqual([]);
    await click(name('File'));
    expect([opened(), focused()]).toEqual([['File'], 'New']);
    await point(name('Edit'), 'pointerenter', { pointerType: 'touch' });
    expect(opened()).toEqual(['File']);
    await point(name('Edit'), 'pointerenter', { pointerType: 'mouse' });
    expect([opened(), focused()]).toEqual([['Edit'], 'Edit']);
    await click(name('Edit'));
    expect(opened()).toEqual([]);
  });

  it('opens a submenu when a mouse rests on its item, and keeps it while the mouse crosses another item on the way in', async () => {
    const { host, opened, focused, name, keys } = await bar();
    await click(name('File'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const item = inside(host, '#item-0-1');
    const plain = name('New').parentElement ?? name('New');
    await over(item);
    expect(opened()).toEqual(['File']);
    await rest();
    expect([opened(), focused()]).toEqual([['File', 'Export as'], 'New']);
    await over(plain);
    await over(inside(host, '#submenu-0-1'));
    await rest();
    expect(opened()).toEqual(['File', 'Export as']);
    await keys('ArrowDown', 'ArrowRight');
    await over(plain);
    await rest();
    expect([opened(), focused()]).toEqual([['File'], 'Export as']);
  });

  it('ignores a key that no entry of the bar has the focus for', async () => {
    const host = await mountElement('cf-menubar', { items: MENUS, label: 'Document' }, '');
    const event = await press(inside(host, '[role="menubar"]'), 'ArrowDown');
    expect([event.defaultPrevented, textsOf(host, '[aria-expanded="true"]')]).toEqual([false, []]);
  });

  it('keeps the focus where it is when no entry starts with the letter typed', async () => {
    const { focused, keys } = await bar();
    await keys('z');
    expect(focused()).toBe('File');
  });

  it('does not open a submenu when a finger touches an item', async () => {
    const { host, opened, name } = await bar();
    await click(name('File'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await point(inside(host, '#item-0-1'), 'pointerenter', { pointerType: 'touch' });
    await rest();
    expect(opened()).toEqual(['File']);
  });

  it('changes nothing when a mouse rests on an item that has no submenu and none is open', async () => {
    const { host, opened, focused, name } = await bar();
    await click(name('File'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await over(present(name('New').parentElement));
    await rest();
    expect([opened(), focused()]).toEqual([['File'], 'New']);
    expect(inside(host, '#submenu-0-1').classList.contains('cf-menubar__menu--open')).toBe(false);
  });

  it('closes when the focus or a pointer goes elsewhere, and by Tab', async () => {
    const { host, opened, keys, name } = await bar();
    const ways = [() => leave(name('New'), document.body), () => point(document.body, 'pointerdown'), () => keys('Tab')];
    for (const way of ways) {
      await click(name('File'));
      expect(opened()).toEqual(['File']);
      await way();
      expect(opened()).toEqual([]);
    }
    expect(inside(host, '#menu-0').classList.contains('cf-menubar__menu--open')).toBe(false);
  });

  // In a page written right to left, after its item is to the left of it.
  const sides: readonly (readonly [string, string[], number, Place, string?])[] = [
    ['after its item', [], 1280, [100, 100, 200, 40]],
    ['before its item when the window ends', ['before'], 1280, [1000, 100, 200, 40]],
    ['inside the menu when neither side has room', ['inside'], 400, [100, 100, 200, 40]],
    ['upward from its item at the bottom of the window', ['up'], 1280, [100, 700, 200, 40]],
    ['after its item, to the left, in a page written right to left', [], 1280, [1000, 100, 200, 40], 'rtl'],
    ['before its item when the window ends on the left, in a page written right to left', ['before'], 1280, [100, 100, 200, 40], 'rtl'],
  ];
  it.for(sides)('opens a submenu %s', async ([, classes, width, item, direction = '']) => {
    const { restore } = placeBoxes(
      { '#item-0-1': item, '#submenu-0-1': [0, 0, 200, 120], '#menu-0': [0, 0, 200, 120], '#name-0': [100, 60, 60, 40] },
      width,
    );
    document.documentElement.style.direction = direction;
    try {
      const { host, keys } = await bar();
      await keys('ArrowDown', 'ArrowDown', 'ArrowRight');
      await rendered();
      const found = [...inside(host, '#submenu-0-1').classList].filter((one) => /__submenu--(?!open)/.test(one)).map((one) => one.split('--')[1]);
      expect(found).toEqual(classes);
    } finally {
      document.documentElement.style.direction = '';
      restore();
    }
  });

  // A submenu inside its menu is narrower than one at the side. Placed again by that size, it would go back and forth.
  it('keeps a submenu inside the menu when its size changes there', async () => {
    const resize = mockResizes();
    const { places, restore } = placeBoxes(
      { '#item-0-1': [100, 100, 200, 40], '#submenu-0-1': [0, 0, 200, 120], '#menu-0': [0, 0, 200, 120], '#name-0': [100, 60, 60, 40] },
      400,
    );
    try {
      const { host, keys } = await bar();
      await keys('ArrowDown', 'ArrowDown', 'ArrowRight');
      places['#submenu-0-1'] = [0, 0, 80, 120];
      await resize(80);
      expect(inside(host, '#submenu-0-1').classList.contains('cf-dropdown-menu__submenu--inside')).toBe(true);
    } finally {
      restore();
    }
  });

  it('opens a menu above its name and from its end edge when there is no room', async () => {
    const { restore } = placeBoxes({ '#menu-0': [0, 0, 200, 120], '#name-0': [1200, 740, 60, 40] });
    try {
      const { host, keys } = await bar();
      await keys('ArrowDown');
      await rendered();
      // The name is 60 wide at 1200, so its end edge is at 1260, and its top is at 740.
      expect(inside(host, '#menu-0').style).toMatchObject({ left: '1060px', top: '620px' });
    } finally {
      restore();
    }
  });

  it('opens a submenu by a click on its item, with the focus on the first entry', async () => {
    const { host, opened, focused, name } = await bar();
    await click(name('File'));
    await click(inside(host, '#item-0-1'));
    expect([opened(), focused()]).toEqual([['File', 'Export as'], 'PDF']);
  });
});

// Every menu of a sample is closed. The tests above open them.
checkContract(import.meta.dirname, samples, {
  classes: ['cf-menubar__menu--open'],
});
