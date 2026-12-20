import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './button-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './button-group.samples.ts';
import { focusable, whenReady } from './button-group.helpers.ts';

const THREE = '<button id="a">One</button><button id="b" disabled>Two</button><button id="c">Three</button><button id="d">Four</button>';

// The group of buttons as a toolbar, and the buttons that it holds.
async function toolbar(settings: Record<string, SettingValue> = {}, html = THREE): Promise<{ host: HTMLElement; buttons: HTMLElement[] }> {
  const host = await mountElement('cf-button-group', { label: 'Tools', toolbar: true, ...settings }, html);
  await rendered();
  await rendered();
  return { host, buttons: [...host.querySelectorAll<HTMLElement>('button')] };
}

// Presses a key on a button of the group. The DOM of the specs does not send an event of a slotted button through the slot, as a browser does, so the
// path of the event is given the button in front of it.
async function press(button: HTMLElement, key: string): Promise<KeyboardEvent> {
  return through(button, new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true }));
}

async function through<Sent extends Event>(button: HTMLElement, event: Sent): Promise<Sent> {
  const path = event.composedPath.bind(event);
  Object.defineProperty(event, 'composedPath', { value: () => [button, ...path()] });
  const slot = inside(present(button.parentElement), 'slot');
  return send(slot, event);
}

const stops = (buttons: HTMLElement[]): Array<string | null> => buttons.map((b) => b.getAttribute('tabindex'));

describe('button-group', () => {
  it('renders cf-button-group with its defaults', async () => {
    const host = await mount('<cf-button-group></cf-button-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('is one Tab stop as a toolbar, and the arrow keys move the stop and the focus, skip a disabled button, and wrap', async () => {
    const { host, buttons } = await toolbar();
    const [a, , c, d] = buttons;
    expect(stops(buttons)).toEqual(['0', '-1', '-1', '-1']);
    const seen: Array<string | undefined> = [];
    for (const [target, key] of [
      [a, 'ArrowRight'],
      [c, 'ArrowRight'],
      [d, 'ArrowRight'],
      [a, 'ArrowLeft'],
      [a, 'End'],
      [d, 'Home'],
    ] as const) {
      const event = await press(present(target), key);
      seen.push((document.activeElement ?? host).id);
      expect(event.defaultPrevented).toBe(true);
    }
    expect(seen).toEqual(['c', 'd', 'a', 'd', 'd', 'a']);
    await press(present(a), 'ArrowRight');
    expect(stops(buttons)).toEqual(['-1', '-1', '0', '-1']);
    expect((await press(present(a), 'a')).defaultPrevented).toBe(false);
  });

  it('moves with the up and down keys when vertical, and leaves the other arrows alone', async () => {
    const { buttons } = await toolbar({ orientation: 'vertical' });
    const [a, , c] = buttons;
    await press(present(a), 'ArrowDown');
    expect(document.activeElement).toBe(c);
    const sideways = await press(present(c), 'ArrowRight');
    expect([sideways.defaultPrevented, document.activeElement]).toEqual([false, c]);
    await press(present(c), 'ArrowUp');
    expect(document.activeElement).toBe(a);
  });

  it('goes to its last button with End and to its first with Home', async () => {
    const { buttons } = await toolbar();
    const [a, , , d] = buttons;
    await press(present(a), 'End');
    expect([document.activeElement, stops(buttons)]).toEqual([d, ['-1', '-1', '-1', '0']]);
    await press(present(d), 'Home');
    expect([document.activeElement, stops(buttons)]).toEqual([a, ['0', '-1', '-1', '-1']]);
  });

  it('says what it is: a labeled group, or a toolbar with its direction', async () => {
    const plain = await mountElement('cf-button-group', { label: 'Actions' }, THREE);
    const group = inside(plain, '[part="group"]');
    expect([group.getAttribute('role'), group.getAttribute('aria-label'), group.hasAttribute('aria-orientation')]).toEqual([
      'group',
      'Actions',
      false,
    ]);
    const bar = await toolbar({ orientation: 'vertical' });
    const barGroup = inside(bar.host, '[part="group"]');
    expect([barGroup.getAttribute('role'), barGroup.getAttribute('aria-orientation')]).toEqual(['toolbar', 'vertical']);
  });

  it('leaves every button in the Tab order without the toolbar setting, and becomes a toolbar when it is set', async () => {
    const { host, buttons } = await toolbar({ toolbar: false });
    expect(stops(buttons)).toEqual([null, null, null, null]);
    expect((await press(present(buttons[0]), 'ArrowRight')).defaultPrevented).toBe(false);
    Reflect.set(host, 'toolbar', true);
    await rendered();
    await rendered();
    expect(stops(buttons)).toEqual(['0', '-1', '-1', '-1']);
    Reflect.set(host, 'toolbar', false);
    await rendered();
    await rendered();
    expect(stops(buttons)).toEqual([null, null, null, null]);
  });

  it('moves the Tab stop to a button that takes the focus, and ignores focus when it is not a toolbar', async () => {
    const { buttons } = await toolbar();
    await through(present(buttons[2]), new FocusEvent('focusin', { bubbles: true, composed: true }));
    expect(stops(buttons)).toEqual(['-1', '-1', '0', '-1']);
    const plain = await toolbar({ toolbar: false });
    await through(present(plain.buttons[2]), new FocusEvent('focusin', { bubbles: true, composed: true }));
    expect(stops(plain.buttons)).toEqual([null, null, null, null]);
  });

  it('swaps the left and right arrows on a right-to-left page', async () => {
    const { host, buttons } = await toolbar({}, '<button id="a">One</button><button id="c">Three</button>');
    host.style.direction = 'rtl';
    await press(present(buttons[0]), 'ArrowLeft');
    expect(document.activeElement).toBe(buttons[1]);
    const right = await press(present(buttons[1]), 'ArrowRight');
    expect([right.defaultPrevented, document.activeElement]).toEqual([true, buttons[0]]);
  });

  it('skips a hidden button, keeps one that only has aria-disabled, and moves the stop off a button that becomes disabled', async () => {
    const { buttons } = await toolbar(
      {},
      '<button id="a">One</button><button id="b" hidden>Two</button><button id="c" aria-disabled="true">Three</button>',
    );
    await press(present(buttons[0]), 'ArrowRight');
    expect(document.activeElement).toBe(buttons[2]);
    present(buttons[2]).setAttribute('disabled', '');
    await rendered();
    await rendered();
    await press(present(buttons[0]), 'ArrowRight');
    expect(document.activeElement).toBe(buttons[0]);
    expect(stops(buttons)).toEqual(['0', '-1', '-1']);
  });

  it('stacks its buttons when they do not fit, and then the up and down keys move', async () => {
    const wide = vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(1500);
    try {
      const { host, buttons } = await toolbar({}, '<button id="a">One</button><button id="c">Three</button>');
      const group = inside(host, '[part="group"]');
      expect([group.classList.contains('cf-button-group--stacked'), group.getAttribute('aria-orientation')]).toEqual([true, 'vertical']);
      await press(present(buttons[0]), 'ArrowDown');
      expect(document.activeElement).toBe(buttons[1]);
    } finally {
      wide.mockRestore();
    }
  });

  it('goes back to a row when the page has room again', async () => {
    const resize = mockResizes();
    const wide = vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(1500);
    const room = vi.spyOn(document.body, 'clientWidth', 'get').mockReturnValue(1400);
    try {
      const { host } = await toolbar();
      const stacked = (): boolean => inside(host, '[part="group"]').classList.contains('cf-button-group--stacked');
      present(host.parentElement).style.padding = '0px';
      await resize();
      expect(stacked()).toBe(true);
      room.mockReturnValue(1500);
      await resize();
      expect(stacked()).toBe(false);
    } finally {
      wide.mockRestore();
      room.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it('gives a button that is added later its place in the arrow key order', async () => {
    const { host, buttons } = await toolbar({}, '<button id="a">One</button>');
    host.insertAdjacentHTML('beforeend', '<button id="b">Two</button>');
    await send(inside(host, 'slot'), new Event('slotchange'));
    await rendered();
    const added = present(host.querySelector<HTMLElement>('#b'));
    expect(stops([...buttons, added])).toEqual(['0', '-1']);
    await press(present(buttons[0]), 'ArrowRight');
    expect(document.activeElement).toBe(added);
  });

  it('does nothing and does not fail when no button is enabled', async () => {
    const { buttons } = await toolbar({}, '<button disabled>One</button><button disabled>Two</button>');
    const event = await press(present(buttons[0]), 'Home');
    expect([event.defaultPrevented, stops(buttons)]).toEqual([true, ['-1', '-1']]);
  });

  it('does nothing and does not fail when the page reports a size before the group has drawn', async () => {
    const resize = mockResizes();
    try {
      const host = document.createElement('cf-button-group');
      host.innerHTML = '<button id="a">One</button>';
      document.body.replaceChildren(host);
      await resize();
      await rendered();
      expect(inside(host, '[part="group"]').classList.contains('cf-button-group--stacked')).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

// The DOM of the spec run does not report delegatesFocus of a shadow root, so the roots say it themselves.
const delegating = (host: Element, child: Element): void => {
  const root = host.attachShadow({ mode: 'open', delegatesFocus: true });
  Object.defineProperty(root, 'delegatesFocus', { value: true });
  root.append(child);
};

describe('the helpers of a button group', () => {
  it('give the focusable element inside nested components that delegate focus, and the element itself otherwise', () => {
    const outer = document.createElement('div');
    const inner = document.createElement('div');
    const button = document.createElement('button');
    inner.setAttribute('tabindex', '0');
    delegating(outer, inner);
    delegating(inner, button);
    expect(focusable(outer)).toBe(button);
    expect(focusable(button)).toBe(button);
  });

  it('wait for a component to say it has drawn, and for nothing else', async () => {
    const plain = document.createElement('div');
    const component = document.createElement('div');
    const order: string[] = [];
    Reflect.set(component, 'componentOnReady', async () => {
      await Promise.resolve();
      order.push('drawn');
    });
    await whenReady(plain);
    await whenReady(component);
    order.push('after');
    expect(order).toEqual(['drawn', 'after']);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-button-group--stack-narrow', 'cf-button-group--stacked', 'cf-button-group__item'] });
