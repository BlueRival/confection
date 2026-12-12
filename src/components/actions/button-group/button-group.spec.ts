import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './button-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { samples } from './button-group.samples.ts';

const THREE = '<button id="a">One</button><button id="b" disabled>Two</button><button id="c">Three</button><button id="d">Four</button>';

// The group of buttons as a toolbar, and the buttons that it holds.
async function toolbar(settings: Record<string, unknown> = {}, html = THREE): Promise<{ host: HTMLElement; buttons: HTMLElement[] }> {
  const host = await mountElement('bx-button-group', { label: 'Tools', toolbar: true, ...settings }, html);
  await rendered();
  await rendered();
  return { host, buttons: [...host.querySelectorAll<HTMLElement>('button')] };
}

// Presses a key on a button of the group. The DOM of the specs does not send an event of a slotted button through the slot, as a browser does, so the
// path of the event is given the button in front of it.
async function press(button: HTMLElement, key: string): Promise<KeyboardEvent> {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true });
  const through = event.composedPath.bind(event);
  Object.defineProperty(event, 'composedPath', { value: () => [button, ...through()] });
  const slot = inside(button.parentElement!, 'slot');
  return send(slot, event);
}

const stops = (buttons: HTMLElement[]): Array<string | null> => buttons.map((b) => b.getAttribute('tabindex'));

describe('button-group', () => {
  it('renders bx-button-group with its defaults', async () => {
    const host = await mount('<bx-button-group></bx-button-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('is one Tab stop as a toolbar, and the arrow keys move the stop and the focus, skip a disabled button, and wrap', async () => {
    const { host, buttons } = await toolbar();
    const [a, , c, d] = buttons;
    expect(stops(buttons)).toEqual(['0', '-1', '-1', '-1']);
    const seen: Array<string | undefined> = [];
    for (const [target, key] of [[a, 'ArrowRight'], [c, 'ArrowRight'], [d, 'ArrowRight'], [a, 'ArrowLeft'], [a, 'End'], [d, 'Home']] as const) {
      const event = await press(target!, key);
      seen.push((document.activeElement ?? host).id);
      expect(event.defaultPrevented).toBe(true);
    }
    expect(seen).toEqual(['c', 'd', 'a', 'd', 'd', 'a']);
    await press(a!, 'ArrowRight');
    expect(stops(buttons)).toEqual(['-1', '-1', '0', '-1']);
    expect((await press(a!, 'a')).defaultPrevented).toBe(false);
  });

  it('moves with the up and down keys when vertical, and leaves the other arrows alone', async () => {
    const { buttons } = await toolbar({ orientation: 'vertical' });
    const [a, , c] = buttons;
    await press(a!, 'ArrowDown');
    expect(document.activeElement).toBe(c);
    const sideways = await press(c!, 'ArrowRight');
    expect([sideways.defaultPrevented, document.activeElement]).toEqual([false, c]);
    await press(c!, 'ArrowUp');
    expect(document.activeElement).toBe(a);
  });

  it('says what it is: a labeled group, or a toolbar with its direction', async () => {
    const plain = await mountElement('bx-button-group', { label: 'Actions' }, THREE);
    const group = inside(plain, '[part="group"]');
    expect([group.getAttribute('role'), group.getAttribute('aria-label'), group.hasAttribute('aria-orientation')]).toEqual(['group', 'Actions', false]);
    const bar = await toolbar({ orientation: 'vertical' });
    const barGroup = inside(bar.host, '[part="group"]');
    expect([barGroup.getAttribute('role'), barGroup.getAttribute('aria-orientation')]).toEqual(['toolbar', 'vertical']);
  });

  it('leaves every button in the Tab order without the toolbar setting, and becomes a toolbar when it is set', async () => {
    const { host, buttons } = await toolbar({ toolbar: false });
    expect(stops(buttons)).toEqual([null, null, null, null]);
    expect((await press(buttons[0]!, 'ArrowRight')).defaultPrevented).toBe(false);
    Reflect.set(host, 'toolbar', true);
    await rendered();
    await rendered();
    expect(stops(buttons)).toEqual(['0', '-1', '-1', '-1']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['orientation', 'variant'],
  classes: ['bx-button-group--stack-narrow', 'bx-button-group--stacked', 'bx-button-group__item'],
});
