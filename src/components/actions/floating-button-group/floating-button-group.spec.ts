import { describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { present } from '../../../../spec-support/present.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { click, inside, leave, point, press } from '../../../../spec-support/user.ts';
import './floating-button-group.tsx';
import { samples } from './floating-button-group.samples.ts';

const TWO = '<button id="folder">Add a folder</button><button id="note">Write a note</button>';
interface GroupHost extends HTMLElement {
  open: boolean;
}
const group = (settings: Record<string, SettingValue> = {}): Promise<GroupHost> =>
  mountElement<GroupHost>('cf-floating-button-group', { label: 'Add', ...settings }, TWO);
const collapsed = (settings: Record<string, SettingValue> = {}): Promise<GroupHost> => group({ collapsible: true, ...settings });
const toggle = (host: HTMLElement): HTMLElement => inside(host, '[part="toggle"]');
const list = (host: HTMLElement): HTMLElement => inside(host, '[part="buttons"]');
const slotted = (host: HTMLElement, id: string): HTMLElement => present(host.querySelector<HTMLElement>(`#${id}`));

describe('floating-button-group', () => {
  it('is a named group that shows its buttons, with no button of its own', async () => {
    const host = await group();
    expect([list(host).getAttribute('role'), list(host).getAttribute('aria-label'), list(host).hidden]).toEqual(['group', 'Add', false]);
    expect(host.shadowRoot?.querySelector('[part="toggle"]')).toBeNull();
  });
});

describe('a collapsible floating button group', () => {
  it('has a named button with a tooltip that shows the buttons and hides them again, and says which it is', async () => {
    const host = await collapsed();
    const state = (): Array<string | boolean | null> => [toggle(host).getAttribute('aria-expanded'), list(host).hidden, host.open];
    expect([toggle(host).getAttribute('aria-label'), Reflect.get(inside(host, 'cf-tooltip'), 'text')]).toEqual(['Add', 'Add']);
    expect(state()).toEqual(['false', true, false]);
    const icon = inside(host, 'svg').innerHTML;
    await click(toggle(host));
    expect([state(), inside(host, 'svg').innerHTML === icon]).toEqual([['true', false, true], false]);
    await click(toggle(host));
    expect(state()).toEqual(['false', true, false]);
  });

  it('has the icon that it is given, and its tooltip on the side that has room', async () => {
    const [plus, edit] = [await collapsed(), await collapsed({ icon: 'edit', placement: 'top-start' })];
    const looks = [plus, edit].map((host) => ({
      icon: inside(host, 'svg').innerHTML,
      tooltip: Reflect.get(inside(host, 'cf-tooltip'), 'placement'),
    }));
    expect(looks[0]?.icon).not.toBe(looks[1]?.icon);
    expect(looks.map(({ tooltip }) => tooltip)).toEqual(['top', 'bottom']);
  });

  it('closes when a button is chosen and takes the focus back, and stays open for a press between two buttons', async () => {
    const host = await collapsed({ open: true });
    slotted(host, 'note').focus();
    await click(list(host));
    expect(host.open).toBe(true);
    await click(inside(host, 'slot'));
    expect([host.open, host.shadowRoot?.activeElement === toggle(host)]).toEqual([false, true]);
  });

  it('takes the focus also in a browser that gives a pressed button none', async () => {
    const host = await collapsed({ open: true });
    expect(document.activeElement).toBe(document.body);
    await click(inside(host, 'slot'));
    expect(host.shadowRoot?.activeElement).toBe(toggle(host));
  });

  it('leaves the focus where the page has put it when a button is chosen', async () => {
    const host = await collapsed({ open: true });
    const field = document.createElement('input');
    document.body.append(field);
    field.focus();
    await click(inside(host, 'slot'));
    expect([host.open, document.activeElement]).toEqual([false, field]);
    field.remove();
  });

  it('closes with Escape and takes the focus back, and leaves every other key and a closed group alone', async () => {
    const host = await collapsed({ open: true });
    slotted(host, 'folder').focus();
    expect([(await press(list(host), 'a')).defaultPrevented, host.open]).toEqual([false, true]);
    expect([(await press(list(host), 'Escape')).defaultPrevented, host.open, host.shadowRoot?.activeElement === toggle(host)]).toEqual([
      true,
      false,
      true,
    ]);
    expect((await press(toggle(host), 'Escape')).defaultPrevented).toBe(false);
  });

  it('closes when a press or the focus goes outside, and stays open for those inside', async () => {
    const host = await collapsed({ open: true });
    await point(slotted(host, 'note'), 'pointerdown');
    await leave(list(host), slotted(host, 'folder'));
    expect(host.open).toBe(true);
    await leave(list(host), document.body);
    expect(host.open).toBe(false);
    host.open = true;
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
  });

  it('warns once when it has no label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await collapsed({ label: '' });
    Reflect.set(host, 'icon', 'edit');
    await rendered();
    expect(warn.mock.calls).toHaveLength(1);
    warn.mockRestore();
  });
});

// The group in a new element, whose own position is the given one.
async function inParent(position: string, count = 1): Promise<{ parent: HTMLElement; groups: HTMLElement[] }> {
  const parent = document.createElement('section');
  parent.style.position = position;
  const groups = Array.from({ length: count }, () => Object.assign(document.createElement('cf-floating-button-group'), { anchor: 'parent' }));
  parent.append(...groups);
  document.body.replaceChildren(parent);
  await rendered();
  await rendered();
  return { parent, groups };
}

describe('the side that the buttons of a collapsible group are on', () => {
  it.each([
    { where: 'a bottom corner with room above', placement: 'bottom-end', top: 600, above: true },
    { where: 'a bottom corner at the top of a short page', placement: 'bottom-end', top: 16, above: false },
    { where: 'a top corner with room below', placement: 'top-end', top: 16, above: false },
    { where: 'a top corner of an element at the end of the window', placement: 'top-end', top: 700, above: true },
  ])('$where: above is $above', async ({ placement, top, above }) => {
    const { restore } = placeBoxes({ '#toggle': [800, top, 56, 56], '#buttons': [700, 0, 156, 136] });
    try {
      const host = await collapsed({ placement, open: true });
      await rendered();
      expect(inside(host, '[part="group"]').classList.contains('cf-floating-button-group--above')).toBe(above);
    } finally {
      restore();
    }
  });

  it('is chosen again when the buttons get their size after the group has opened, also after the group has moved in the page', async () => {
    const resized = mockResizes();
    const { places, restore } = placeBoxes({ '#toggle': [800, 60, 56, 56], '#buttons': [700, 0, 0, 0] });
    try {
      const host = await collapsed({ open: true });
      const isAbove = (): boolean => inside(host, '[part="group"]').classList.contains('cf-floating-button-group--above');
      expect(isAbove()).toBe(true);
      places['#buttons'] = [700, 0, 156, 136];
      await resized();
      expect(isAbove()).toBe(false);
      document.body.append(host);
      places['#toggle'] = [800, 600, 56, 56];
      await resized();
      expect(isAbove()).toBe(true);
    } finally {
      restore();
      vi.unstubAllGlobals();
    }
  });
});

describe('a floating button group in a corner of its parent', () => {
  it('makes the parent the place that it is in, until the last group of the parent goes', async () => {
    const { parent, groups } = await inParent('static', 2);
    expect(parent.style.position).toBe('relative');
    present(groups[0]).remove();
    expect(parent.style.position).toBe('relative');
    present(groups[1]).remove();
    expect(parent.style.position).toBe('');
  });

  it('leaves a parent alone that has a position of its own', async () => {
    const { parent, groups } = await inParent('fixed');
    expect(parent.style.position).toBe('fixed');
    present(groups[0]).remove();
    expect(parent.style.position).toBe('fixed');
  });

  it('gives the parent back when it moves to the window', async () => {
    const { parent, groups } = await inParent('static');
    Reflect.set(present(groups[0]), 'anchor', 'window');
    await rendered();
    expect(parent.style.position).toBe('');
  });
});

// Where the group is comes from its styles alone: library-tests/floating-buttons.test.ts tests that in the browsers.
checkContract(import.meta.dirname, samples, { settings: ['anchor', 'icon', 'orientation', 'placement'] });
