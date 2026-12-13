import { afterEach, describe, expect, it, vi } from 'vitest';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { allInside, click, inside, leave, point, press, textsOf } from '../../../../spec-support/user.ts';
import './primary-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './primary-navigation.samples.ts';

const ITEMS = [
  { href: '#home', label: 'Home' },
  { label: 'Records', children: [{ href: '#search', label: 'Search' }, { href: '#requests', label: 'Requests', current: true }] },
  { label: 'Help', children: [{ href: '#guides', label: 'Guides' }] },
];
const GROUP = '.bx-primary-navigation__group';
const PANEL = '.bx-primary-navigation__panel';

const navigation = (): Promise<HTMLElement> => mountElement('bx-primary-navigation', { items: ITEMS });
const expanded = (host: HTMLElement): (string | null)[] => allInside(host, GROUP).map((one) => one.getAttribute('aria-expanded'));
const openLinks = (host: HTMLElement): string[] => textsOf(host, `${PANEL}--open a`);

// The page of a spec file applies no container query, so a test says whether the panel floats, as it does in the row, or is part of the list.
const panelsAre = (position: 'absolute' | 'static'): void => {
  const real = window.getComputedStyle.bind(window);
  vi.stubGlobal('getComputedStyle', (one: Element) => (one.matches(PANEL) ? { position } : real(one)));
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
    if (help) await click(help);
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
    { where: 'near the end side of the window', left: 1100, end: true },
    { where: 'near the start side of the window', left: 16, end: false },
  ])('lines the panel up with the edge of the button that keeps it in the window, $where', async ({ left, end }) => {
    const { restore } = placeBoxes({ [GROUP]: [left, 0, 150, 48], [PANEL]: [left, 52, 300, 200] });
    try {
      const host = await opened();
      expect(inside(host, `${PANEL}--open`).classList.contains('bx-primary-navigation__panel--end')).toBe(end);
    } finally {
      restore();
    }
  });
});

checkContract(import.meta.dirname, samples, { classes: ['bx-primary-navigation__panel--open', 'bx-primary-navigation__panel--end'] });
