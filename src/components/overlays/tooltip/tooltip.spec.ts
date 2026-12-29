import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove, placeBoxes } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './tooltip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, point, press, send, sendThroughSlot } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './tooltip.samples.ts';
import { resolveTarget } from './tooltip.helpers.ts';

interface TooltipHost extends HTMLElement {
  open: boolean;
  text: string;
  show: () => Promise<void>;
  hide: () => Promise<void>;
}

// A tooltip around a button, and its container, which hears the pointer.
async function around(settings: Record<string, SettingValue> = {}): Promise<{ host: TooltipHost; container: HTMLElement; button: HTMLElement }> {
  const host = await mountElement<TooltipHost>('cf-tooltip', { text: 'Exports the findings', delay: 300, ...settings }, '<button>Export</button>');
  return { host, container: inside(host, '.cf-tooltip'), button: present(host.querySelector('button')) };
}

// Moves the fake clock on, with a little more so that the renders that follow are drawn, then puts the real clock back.
async function wait(milliseconds: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(milliseconds + 100);
  vi.useRealTimers();
}

afterEach(() => vi.useRealTimers());

describe('tooltip', () => {
  it('renders cf-tooltip with its defaults', async () => {
    const host = await mount('<cf-tooltip></cf-tooltip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('using a tooltip', () => {
  it('opens after the delay when the pointer stays, and closes when it leaves', async () => {
    const { host, container } = await around();
    vi.useFakeTimers();
    container.dispatchEvent(new Event('mouseenter'));
    await vi.advanceTimersByTimeAsync(299);
    expect(host.open).toBe(false);
    await wait(1);
    expect(host.open).toBe(true);
    await point(container, 'mouseleave');
    expect(host.open).toBe(false);
  });

  it('opens for the focus of a keyboard, and not for the focus of a mouse click', async () => {
    const { host, container, button } = await around({ delay: 0 });
    let byKeyboard = false;
    Object.defineProperty(button, 'matches', { value: () => byKeyboard });
    const focused = async (): Promise<boolean> => {
      vi.useFakeTimers();
      void sendThroughSlot(button, container, new FocusEvent('focusin'));
      await wait(0);
      return host.open;
    };
    expect(await focused()).toBe(false);
    byKeyboard = true;
    expect(await focused()).toBe(true);
    await sendThroughSlot(button, container, new FocusEvent('focusout'));
    expect(host.open).toBe(false);
  });

  it('does not open when the pointer leaves before the delay, when it is disabled, or when it has no text', async () => {
    const quick = await around();
    vi.useFakeTimers();
    quick.container.dispatchEvent(new Event('mouseenter'));
    quick.container.dispatchEvent(new Event('mouseleave'));
    await wait(1000);
    expect(quick.host.open).toBe(false);
    for (const settings of [{ disabled: true }, { text: '' }]) {
      const { host, container } = await around(settings);
      vi.useFakeTimers();
      container.dispatchEvent(new Event('mouseenter'));
      await wait(1000);
      await host.show();
      expect(host.open).toBe(false);
    }
  });

  it('closes with Escape, and when the trigger is pressed', async () => {
    const { host, button, container } = await around();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    await press(button, 'Escape');
    expect(host.open).toBe(false);
    await host.show();
    await point(container, 'pointerdown');
    expect(host.open).toBe(false);
  });

  // On a touch screen no pointer leaves the trigger: WebKit sends nothing to the trigger when a person taps elsewhere.
  it('closes when a person presses elsewhere on the page', async () => {
    const { host } = await around();
    await host.show();
    await rendered();
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(host.open).toBe(false);
  });

  it('opens at once with show and closes with hide, and tells a screen reader nothing about the bubble itself', async () => {
    const { host } = await around();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    expect(inside(host, '.cf-tooltip--open')).toBeTruthy();
    expect(inside(host, '[role="tooltip"]').getAttribute('aria-hidden')).toBe('true');
    await host.hide();
    await rendered();
    expect(host.open).toBe(false);
    expect(host.shadowRoot?.querySelector('.cf-tooltip--open')).toBeNull();
  });

  it('describes the trigger with its text, follows a change of the text, and leaves the description out when decorative', async () => {
    const { host, button } = await around();
    await rendered();
    expect(button.getAttribute('aria-description')).toBe('Exports the findings');
    host.text = 'Exports every finding';
    await rendered();
    await rendered();
    expect(button.getAttribute('aria-description')).toBe('Exports every finding');
    const plain = await around({ decorative: true });
    await rendered();
    expect(plain.button.hasAttribute('aria-description')).toBe(false);
    host.remove();
    expect(button.hasAttribute('aria-description')).toBe(false);
  });

  it('moves the description to a new trigger when the page replaces the old one', async () => {
    const { host, button } = await around();
    await rendered();
    const replacement = document.createElement('button');
    button.replaceWith(replacement);
    await send(inside(host, 'slot'), new Event('slotchange'));
    await vi.waitFor(() => expect(replacement.getAttribute('aria-description')).toBe('Exports the findings'));
    expect(button.hasAttribute('aria-description')).toBe(false);
  });

  it('keeps a description that the trigger already has', async () => {
    const host = await mountElement<TooltipHost>(
      'cf-tooltip',
      { text: 'Exports the findings' },
      '<button aria-description="Own text">Export</button>',
    );
    await rendered();
    expect(host.querySelector('button')?.getAttribute('aria-description')).toBe('Own text');
  });
});

describe('where a tooltip opens', () => {
  it.each([
    { where: 'centered on a trigger with room on both sides', left: 600, width: 80, page: 1280, direction: 'ltr', align: 'center' },
    { where: 'from the left edge of a trigger at the left edge', left: 10, width: 40, page: 1280, direction: 'ltr', align: 'start' },
    { where: 'from the right edge of a trigger at the right edge', left: 1240, width: 30, page: 1280, direction: 'ltr', align: 'end' },
    {
      where: 'from the left edge, which is the end of a page that reads from the right',
      left: 10,
      width: 40,
      page: 1280,
      direction: 'rtl',
      align: 'end',
    },
    {
      where: 'in a window narrower than the bubble, from the side nearer to the trigger',
      left: 120,
      width: 20,
      page: 150,
      direction: 'ltr',
      align: 'end',
    },
    { where: 'in that window from the left edge of a trigger at the left', left: 20, width: 20, page: 150, direction: 'ltr', align: 'start' },
  ])('opens $where', async ({ left, width, page, direction, align }) => {
    const { restore } = placeBoxes({ '.cf-tooltip': [left, 100, width, 40], '.cf-tooltip__bubble': [0, 0, 200, 30] }, page);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(Object.assign(Object.create(null), { direction, getPropertyValue: () => '' }));
    try {
      const { host } = await around({ open: true });
      await rendered();
      const classes = inside(host, '.cf-tooltip').classList;
      expect(['start', 'end'].find((side) => classes.contains(`cf-tooltip--align-${side}`)) ?? 'center').toBe(align);
    } finally {
      restore();
      vi.restoreAllMocks();
    }
  });

  it('places the open bubble again when its size changes, keeps all of it in the window, and stops when it closes', async () => {
    const resized = mockResizes();
    const { places, restore } = placeBoxes({ '.cf-tooltip': [150, 100, 100, 40], '.cf-tooltip__bubble': [0, 0, 80, 30] }, 320);
    try {
      const { host, container } = await around({ open: true });
      const shift = (): string => inside(host, '.cf-tooltip__bubble').style.getPropertyValue('--_tooltip-shift');
      const atEnd = (): boolean => container.classList.contains('cf-tooltip--align-end');
      await rendered();
      expect([atEnd(), shift()]).toEqual([false, '0px']);
      places['.cf-tooltip__bubble'] = [0, 0, 245, 30];
      await resized();
      expect([atEnd(), shift()]).toEqual([true, '0px']);
      places['.cf-tooltip__bubble'] = [0, 0, 288, 30];
      await resized();
      expect([atEnd(), shift()]).toEqual([true, '38px']);
      await host.hide();
      await rendered();
      places['.cf-tooltip__bubble'] = [0, 0, 80, 30];
      await resized();
      expect(atEnd()).toBe(true);
    } finally {
      restore();
      vi.unstubAllGlobals();
    }
  });

  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'bottom', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'bottom', top: 5000, above: false },
    { where: 'above the window, set to open above', placement: 'top', top: -500, above: true },
    { where: 'in the middle of the window, set to open above', placement: 'top', top: 400, above: true },
    { where: 'near the top of the window, set to open above where it just fits', placement: 'top', top: 310, above: true },
    { where: 'at the top of the window, set to open above where there is no room', placement: 'top', top: 20, above: false },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    const open = (): Promise<HTMLElement> =>
      mount(`<cf-tooltip text="Exports the findings" placement="${placement}" open><button>Export</button></cf-tooltip>`);
    expect(await opensAbove(open, top, { surface: 'cf-tooltip__bubble', above: 'cf-tooltip--above' })).toBe(above);
  });
});

// The DOM of the spec run does not report delegatesFocus of a shadow root, so the roots say it themselves.
const delegating = (host: Element, ...children: Element[]): void => {
  const root = host.attachShadow({ mode: 'open', delegatesFocus: true });
  Object.defineProperty(root, 'delegatesFocus', { value: true });
  root.append(...children);
};

describe('the element that carries the description of a tooltip', () => {
  it('is the focusable element inside a component that delegates focus, however deep, and the element itself otherwise', () => {
    const outer = document.createElement('div');
    const middle = document.createElement('div');
    const button = document.createElement('button');
    middle.setAttribute('tabindex', '0');
    delegating(outer, middle);
    delegating(middle, button);
    expect(resolveTarget(outer)).toBe(button);
    expect(resolveTarget(button)).toBe(button);
    expect(resolveTarget(null)).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['delay', 'disabled', 'placement'],
  classes: ['cf-tooltip--align-end', 'cf-tooltip--align-start'],
});
