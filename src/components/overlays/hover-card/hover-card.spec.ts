import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { type Place, placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { heard, inside, press, sendThroughSlot } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import '../../actions/link/link.tsx';
import '../../media/avatar/avatar.tsx';
import './hover-card.tsx';
import { samples } from './hover-card.samples.ts';

interface CardHost extends HTMLElement {
  open: boolean;
  show: () => Promise<void>;
  hide: () => Promise<void>;
}

// A card about a link, with a link in the card. The frame hears the pointer and the focus.
async function card(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: CardHost; frame: HTMLElement; link: HTMLElement; inner: HTMLElement }> {
  const host = await mountElement<CardHost>(
    'cf-hover-card',
    { delay: 300, ...settings },
    '<a slot="trigger" href="#dana">Dana</a><a class="inner" href="#mail">Email</a>',
  );
  return {
    host,
    frame: inside(host, '.cf-hover-card'),
    link: present(host.querySelector<HTMLElement>('[slot]')),
    inner: present(host.querySelector<HTMLElement>('.inner')),
  };
}

// Moves the mock clock on and draws what it changed.
async function pass(milliseconds: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(milliseconds);
}

const pointer = (frame: HTMLElement, name: string, pointerType = 'mouse'): boolean => frame.dispatchEvent(new PointerEvent(name, { pointerType }));
const focus = (from: HTMLElement, frame: HTMLElement, visible: boolean): void => {
  Object.defineProperty(from, 'matches', { configurable: true, value: () => visible });
  void sendThroughSlot(from, frame, new FocusEvent('focusin'));
};

// The renders that wait on the mock clock are drawn before the real clock is back. Without it they are lost, and no later test draws anything.
afterEach(async () => {
  if (vi.isFakeTimers()) {
    await pass(100);
  }
  vi.useRealTimers();
});

describe('opening a hover card', () => {
  it('opens when a mouse has stayed for the delay, and not before', async () => {
    const { host, frame } = await card();
    vi.useFakeTimers();
    pointer(frame, 'pointerenter');
    await pass(299);
    expect(host.open).toBe(false);
    await pass(1);
    expect(host.open).toBe(true);
  });

  it('does not open for a mouse that only passes over, or for a touch', async () => {
    const { host, frame } = await card();
    vi.useFakeTimers();
    pointer(frame, 'pointerenter');
    await pass(200);
    pointer(frame, 'pointerleave');
    await pass(1000);
    pointer(frame, 'pointerenter', 'touch');
    await pass(1000);
    expect(host.open).toBe(false);
  });

  it('opens for the focus of a keyboard, and not for the focus of a mouse click', async () => {
    const { host, frame, link } = await card();
    vi.useFakeTimers();
    focus(link, frame, false);
    await pass(1000);
    expect(host.open).toBe(false);
    focus(link, frame, true);
    await pass(300);
    expect(host.open).toBe(true);
  });

  it('tells the page when it has opened and when it has closed', async () => {
    const { host } = await card();
    const opened = heard(host, 'cf-open');
    const closed = heard(host, 'cf-close');
    await host.show();
    await rendered();
    expect([opened.length, closed.length]).toEqual([1, 0]);
    await host.hide();
    await rendered();
    expect([opened.length, closed.length]).toEqual([1, 1]);
  });
});

describe('closing a hover card', () => {
  it('stays while the pointer moves from the link to the card, and closes after the pointer has left', async () => {
    const { host, frame } = await card({ open: true });
    vi.useFakeTimers();
    pointer(frame, 'pointerenter');
    pointer(frame, 'pointerleave');
    await pass(150);
    pointer(frame, 'pointerenter');
    await pass(1000);
    expect(host.open).toBe(true);
    pointer(frame, 'pointerleave');
    await pass(200);
    expect(host.open).toBe(false);
  });

  it('stays while the focus moves into the card, or when only the pointer leaves', async () => {
    const { host, frame, link, inner } = await card({ open: true });
    vi.useFakeTimers();
    focus(link, frame, true);
    void sendThroughSlot(link, frame, new FocusEvent('focusout'));
    focus(inner, frame, true);
    pointer(frame, 'pointerenter');
    pointer(frame, 'pointerleave');
    await pass(1000);
    expect(host.open).toBe(true);
    void sendThroughSlot(inner, frame, new FocusEvent('focusout'));
    await pass(200);
    expect(host.open).toBe(false);
  });

  it('closes with Escape wherever the focus is, and keeps the key from a dialog around it', async () => {
    const { host } = await card({ open: true });
    const event = await press(document.body, 'Escape');
    expect([host.open, event.defaultPrevented]).toEqual([false, true]);
    expect((await press(document.body, 'Escape')).defaultPrevented).toBe(false);
  });

  it('gives the focus back to the link when Escape closes a card that holds it', async () => {
    const { host, link } = await card({ open: true });
    const focused = vi.spyOn(link, 'focus');
    await press(document.body, 'Escape');
    expect(focused).not.toHaveBeenCalled();
    await host.show();
    await rendered();
    Object.defineProperty(inside(host, '[part=card]'), 'matches', { value: (selector: string) => selector === ':focus-within' });
    await press(document.body, 'Escape');
    expect(focused).toHaveBeenCalledOnce();
  });
});

describe('placing a hover card', () => {
  const CARD: Place = [0, 0, 300, 200];

  it.each([
    { where: 'under the link', left: 100, top: 100, moved: '0px', above: false },
    { where: 'moved back into the window at the right edge', left: 1200, top: 100, moved: '-236px', above: false },
    {
      where: 'along the right edge of the link on a page that reads from the right',
      left: 600,
      top: 100,
      moved: '-240px',
      above: false,
      direction: 'rtl',
    },
    { where: 'above a link at the bottom', left: 100, top: 740, moved: '0px', above: true },
  ])('opens $where', async ({ left, top, moved, above, direction = 'ltr' }) => {
    document.documentElement.style.direction = direction;
    const layout = placeBoxes({ '.cf-hover-card': [left, top, 60, 20], '.cf-hover-card__card': CARD });
    try {
      const { host, frame } = await card({ open: true });
      await rendered();
      expect(inside(host, '[part=card]').style.getPropertyValue('--_left')).toBe(moved);
      expect(frame.className.includes('--above')).toBe(above);
    } finally {
      layout.restore();
      document.documentElement.style.direction = '';
    }
  });

  it('moves back into a window that has become narrower, for as long as it is open', async () => {
    const layout = placeBoxes({ '.cf-hover-card': [100, 100, 60, 20], '.cf-hover-card__card': CARD });
    try {
      const { host } = await card({ open: true });
      const moved = (): string => inside(host, '[part=card]').style.getPropertyValue('--_left');
      layout.places['.cf-hover-card'] = [1200, 100, 60, 20];
      window.dispatchEvent(new Event('resize'));
      expect(moved()).toBe('-236px');
      await host.hide();
      await rendered();
      layout.places['.cf-hover-card'] = [100, 100, 60, 20];
      window.dispatchEvent(new Event('resize'));
      expect(moved()).toBe('-236px');
    } finally {
      layout.restore();
    }
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-hover-card--above'], settings: ['delay'] });
