import { Build } from '@stencil/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, click, heard, heardToggles, inside, leave, point, press, textsOf } from '../../../../spec-support/user.ts';
import './primary-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './primary-navigation.samples.ts';

const ITEMS = [
  { href: '#home', label: 'Home' },
  {
    label: 'Records',
    children: [
      { href: '#search', label: 'Search' },
      { href: '#requests', label: 'Requests', current: true },
    ],
  },
  { label: 'Help', children: [{ href: '#guides', label: 'Guides' }] },
];
const GROUP = '.cf-primary-navigation__group';
const PANEL = '.cf-primary-navigation__panel';

const navigation = (): Promise<HTMLElement> => mountElement('cf-primary-navigation', { items: ITEMS });
const expanded = (host: HTMLElement): (string | null)[] => allInside(host, GROUP).map((one) => one.getAttribute('aria-expanded'));
const openLinks = (host: HTMLElement): string[] => textsOf(host, `${PANEL}--open a`);

// The page of a spec file applies no container query, so a test says whether the panel floats, as it does in the row, or is part of the list.
const panelsAre = (position: 'absolute' | 'static'): void => {
  const real = window.getComputedStyle.bind(window);
  vi.stubGlobal('getComputedStyle', (one: Element) => (one.matches(PANEL) ? { position, getPropertyValue: () => '' } : real(one)));
};

async function opened(position: 'absolute' | 'static' = 'absolute'): Promise<HTMLElement> {
  panelsAre(position);
  const host = await navigation();
  await click(inside(host, GROUP));
  return host;
}

describe('primary-navigation', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('opens the panel of a group from its button, closes it from the same button, and names the panel it controls', async () => {
    const host = await opened();
    expect(expanded(host)).toEqual(['true', 'false']);
    expect(openLinks(host)).toEqual(['Search', 'Requests']);
    expect(inside(host, `${PANEL}--open`).id).toBe(inside(host, GROUP).getAttribute('aria-controls'));
    await click(inside(host, GROUP));
    expect(expanded(host)).toEqual(['false', 'false']);
  });

  it('keeps one group open at a time', async () => {
    const host = await opened();
    const [, help] = allInside(host, GROUP);
    if (help) {
      await click(help);
    }
    expect(expanded(host)).toEqual(['false', 'true']);
    expect(openLinks(host)).toEqual(['Guides']);
  });

  it('closes the panel on Escape, returns focus to the button, and keeps the key from what is around it', async () => {
    const host = await opened();
    const above = vi.fn();
    host.addEventListener('keydown', above);
    const link = inside(host, `${PANEL}--open a`);
    link.focus();
    await press(link, 'Escape');
    expect(expanded(host)).toEqual(['false', 'false']);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, GROUP));
    expect(above).not.toHaveBeenCalled();
  });

  it('lets Escape through when no panel is open', async () => {
    const host = await navigation();
    const above = vi.fn();
    host.addEventListener('keydown', above);
    await press(inside(host, GROUP), 'Escape');
    expect(above).toHaveBeenCalledOnce();
  });

  it.each([
    { what: 'a pointer goes down outside it', leaveIt: () => point(document.body, 'pointerdown') },
    { what: 'focus moves to another entry', leaveIt: (host: HTMLElement) => leave(inside(host, `${PANEL}--open a`), inside(host, 'a')) },
    { what: 'a person follows a link in it', leaveIt: (host: HTMLElement) => click(inside(host, `${PANEL}--open a`)) },
  ])('closes a floating panel when $what, and leaves a panel in the list open', async ({ leaveIt }) => {
    const row = await opened('absolute');
    await leaveIt(row);
    expect(expanded(row)).toEqual(['false', 'false']);
    const list = await opened('static');
    await leaveIt(list);
    expect(expanded(list)).toEqual(['true', 'false']);
  });

  it('keeps the panel open while focus and the pointer stay in the group, and when the window loses focus', async () => {
    const host = await opened();
    const link = inside(host, `${PANEL}--open a`);
    await point(link, 'pointerdown');
    await leave(inside(host, GROUP), link);
    await leave(link, null);
    expect(expanded(host)).toEqual(['true', 'false']);
  });

  it('marks only the group that holds the current page', async () => {
    const host = await navigation();
    expect(textsOf(host, `${GROUP}--has-current`)).toEqual(['Records']);
  });

  it.each([
    { where: 'near the end side of the window', left: 1100, at: '950px' },
    { where: 'near the start side of the window', left: 16, at: '16px' },
  ])('lines the panel up with the edge of the button that keeps it in the window, $where', async ({ left, at }) => {
    const { restore } = placeBoxes({ [GROUP]: [left, 0, 150, 48], [PANEL]: [left, 52, 300, 200] });
    try {
      const host = await opened();
      expect(inside(host, `${PANEL}--open`).style.left).toBe(at);
    } finally {
      restore();
    }
  });

  describe('with overflow set to more', () => {
    const ENTRY = '.cf-primary-navigation__entry';
    const MORE = `${ENTRY}--more`;
    const LIST = '.cf-primary-navigation__list';
    const SECTIONS = [{ href: '#home', label: 'Home' }, { href: '#reports', label: 'Reports' }, ...ITEMS.slice(1)];
    const inRow = (host: HTMLElement): string[] => textsOf(host, `${ENTRY}:not(${ENTRY}--out) > .cf-primary-navigation__link`);

    // A row of the given width. Each entry is 100 pixels wide, and the More button 80.
    async function row(width: number, settings: Record<string, SettingValue> = { overflow: 'more' }) {
      const resized = mockResizes();
      const layout = placeBoxes({ [LIST]: [0, 0, width, 48], [MORE]: [0, 0, 80, 48], [ENTRY]: [0, 0, 100, 48] });
      const host = await mountElement('cf-primary-navigation', { items: SECTIONS, ...settings });
      const resize = async (to: number): Promise<void> => {
        layout.places[LIST] = [0, 0, to, 48];
        await resized();
      };
      return { host, resize, restore: layout.restore };
    }

    it.each([
      { what: 'all of them, when they fit exactly', width: 400, shown: ['Home', 'Reports', 'Records', 'Help'] },
      { what: 'those that fit beside the More button', width: 399, shown: ['Home', 'Reports', 'Records', 'More'] },
      { what: 'one fewer when the More button takes its place', width: 379, shown: ['Home', 'Reports', 'More'] },
      { what: 'only the More button, when nothing fits beside it', width: 100, shown: ['More'] },
    ])('keeps in the row $what', async ({ width, shown }) => {
      const { host, restore } = await row(width);
      try {
        expect(inRow(host)).toEqual(shown);
      } finally {
        restore();
      }
    });

    it('moves entries out and back as the row changes size', async () => {
      const { host, resize, restore } = await row(400);
      try {
        await resize(280);
        expect(inRow(host)).toEqual(['Home', 'Reports', 'More']);
        await resize(400);
        expect(inRow(host)).toEqual(['Home', 'Reports', 'Records', 'Help']);
      } finally {
        restore();
      }
    });

    it('lists what left the row in its panel, with the links of a group under the name of the group, and marks the current page', async () => {
      const { host, restore } = await row(280);
      try {
        await click(inside(host, `${MORE} ${GROUP}`));
        expect(openLinks(host)).toEqual(['Search', 'Requests', 'Guides']);
        const lists = allInside(host, `${PANEL}--open ul`);
        expect(lists.map((list) => host.shadowRoot?.getElementById(list.getAttribute('aria-labelledby') ?? '')?.textContent)).toEqual([
          'Records',
          'Help',
        ]);
        expect(inside(host, `${MORE} ${GROUP}`).matches(`${GROUP}--has-current`)).toBe(true);
      } finally {
        restore();
      }
    });

    it('closes an open panel when its entry leaves the row, and keeps it open while its entry stays', async () => {
      const { host, resize, restore } = await row(400);
      try {
        await click(allInside(host, GROUP)[0] as HTMLElement);
        expect(openLinks(host)).toEqual(['Search', 'Requests']);
        await resize(399);
        expect(openLinks(host)).toEqual(['Search', 'Requests']);
        await resize(280);
        expect(allInside(host, `${PANEL}--open`)).toEqual([]);
      } finally {
        restore();
      }
    });

    it('moves focus to the More button when the entry that has it leaves the row', async () => {
      const { host, resize, restore } = await row(400);
      try {
        allInside(host, GROUP)[1]?.focus();
        await resize(280);
        expect(host.shadowRoot?.activeElement).toBe(inside(host, `${MORE} ${GROUP}`));
      } finally {
        restore();
      }
    });

    it('keeps the row as it is when it is resized but the same entries still fit', async () => {
      const { host, resize, restore } = await row(280);
      try {
        await resize(300);
        expect(inRow(host)).toEqual(['Home', 'Reports', 'More']);
      } finally {
        restore();
      }
    });

    it('shows every entry again when the page turns the More button off, and ignores later resizes', async () => {
      const { host, resize, restore } = await row(280);
      try {
        Reflect.set(host, 'overflow', 'wrap');
        await resize(100);
        expect(inRow(host)).toEqual(['Home', 'Reports', 'Records', 'Help']);
      } finally {
        restore();
      }
    });

    it('wraps the row when overflow is not set, and has no More button', async () => {
      const { host, restore } = await row(100, {});
      try {
        expect(inRow(host)).toEqual(['Home', 'Reports', 'Records', 'Help']);
      } finally {
        restore();
      }
    });

    it('names the More button as the page says', async () => {
      const { host, restore } = await row(100, { overflow: 'more', moreLabel: 'All sections' });
      try {
        expect(inRow(host)).toEqual(['All sections']);
      } finally {
        restore();
      }
    });
  });
});

// The page of a spec file computes no layout, so the group of the entries that do not fit is empty in the samples. The tests above show it.
interface FoldingHost extends HTMLElement {
  open: boolean;
}

const TOGGLE = '[part="toggle"]';
const folding = (settings: Record<string, SettingValue> = {}): Promise<FoldingHost> =>
  mountElement<FoldingHost>('cf-primary-navigation', { items: ITEMS, collapsible: true, ...settings });

describe('a primary navigation that folds behind a menu button', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('has no menu button unless it is collapsible', async () => {
    expect(allInside(await navigation(), TOGGLE)).toHaveLength(0);
  });

  // A page that a server drew, read without its script, has no button that works: the list stays in view.
  it('shows the list and no menu button where no script runs', async () => {
    Build.isBrowser = false;
    const host = await folding();
    Build.isBrowser = true;
    expect(allInside(host, TOGGLE)).toHaveLength(0);
    expect(inside(host, 'nav').classList.contains('cf-primary-navigation--collapsible')).toBe(false);
  });

  it('opens and closes the list from the menu button, tells the page, and tells a screen reader', async () => {
    const host = await folding();
    const toggles = heardToggles(host);
    const button = inside(host, TOGGLE);
    expect([button.getAttribute('aria-expanded'), button.textContent.trim()]).toEqual(['false', 'Menu']);
    expect(inside(host, `#${button.getAttribute('aria-controls')}`).localName).toBe('ul');
    await click(button);
    expect([host.open, button.getAttribute('aria-expanded'), host.hasAttribute('open')]).toEqual([true, 'true', true]);
    expect(inside(host, 'nav').classList.contains('cf-primary-navigation--open')).toBe(true);
    await click(button);
    expect([host.open, button.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect(toggles).toEqual([{ open: true }, { open: false }]);
  });

  it('names the menu button with the toggle label', async () => {
    expect(inside(await folding({ toggleLabel: 'Sections' }), TOGGLE).textContent.trim()).toBe('Sections');
  });

  it('closes with Escape and returns the focus to the menu button, after an open panel has closed', async () => {
    panelsAre('static');
    const host = await folding({ open: true });
    await click(inside(host, GROUP));
    await press(inside(host, GROUP), 'Escape');
    expect([host.open, expanded(host)]).toEqual([true, ['false', 'false']]);
    const escape = await press(inside(host, 'a'), 'Escape');
    expect([host.open, escape.defaultPrevented, host.shadowRoot?.activeElement]).toEqual([false, true, inside(host, TOGGLE)]);
    expect((await press(inside(host, 'a'), 'Escape')).defaultPrevented).toBe(false);
  });

  it('reports what a person chooses, an entry that leads nowhere too, and never a disabled one', async () => {
    const host = await folding({
      open: true,
      items: [
        { label: 'Home', href: '#home' },
        { label: 'Sign out', value: 'out' },
        { label: 'Forecast', href: '#forecast', disabled: true },
      ],
    });
    const chosen = heard(host, 'cf-select');
    expect(textsOf(host, 'button[part="link"]')).toEqual(['Sign out', 'Forecast']);
    for (const link of allInside(host, '[part="link"]').toReversed()) {
      await click(link);
    }
    expect(chosen).toEqual([{ value: 'out' }, { value: 'Home' }]);
  });

  it('closes when a link is chosen, and stays open for the button of a group', async () => {
    panelsAre('static');
    const host = await folding({ open: true });
    await click(inside(host, GROUP));
    expect(host.open).toBe(true);
    await click(inside(host, 'a'));
    expect(host.open).toBe(false);
  });

  it('closes on a press outside and when the focus leaves, and stays open for what is inside', async () => {
    const host = await folding({ open: true });
    const toggles = heardToggles(host);
    await point(inside(host, 'nav'), 'pointerdown');
    await leave(inside(host, 'a'), inside(host, GROUP));
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
    await click(inside(host, TOGGLE));
    await leave(inside(host, 'a'), document.body);
    expect([host.open, toggles]).toEqual([false, [{ open: false }, { open: true }, { open: false }]]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['heading'],
  settings: ['moreLabel'],
  classes: ['cf-primary-navigation__heading', 'cf-primary-navigation__links', 'cf-primary-navigation__panel--open'],
});
