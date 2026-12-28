import { describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, click, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import '../../overlays/modal-dialog/modal-dialog.tsx';
import { isPicture, keepMiddle, nameOf, quiet, swipeOf, zoomFrom } from './lightbox.helpers.ts';
import './lightbox.tsx';
import { samples } from './lightbox.samples.ts';

const PICTURES =
  '<img src="/a.jpg" alt="A harbor" data-caption="The harbor."><img src="/b.jpg" alt="A bridge"><img src="/c.jpg" alt="A market" data-caption="The market.">';

interface LightboxHost extends HTMLElement {
  current: number;
  show(position?: number): Promise<void>;
  close(): Promise<void>;
}
interface DialogHost extends HTMLElement {
  open: boolean;
  heading: string;
  close(reason?: string): Promise<void>;
}

async function lightbox(settings: Record<string, SettingValue> = {}, html = PICTURES) {
  const host = await mountElement<LightboxHost>('cf-lightbox', settings, html);
  const dialog = inside<DialogHost>(host, '[part="dialog"]');
  const button = (name: string): HTMLElement => inside(host, `[part="${name}-button"]`);
  const names = (): string[] => allInside(host, 'button').map((one) => one.getAttribute('part') ?? '');
  const zoom = (): string => inside(host, '[part="stage"] > div').style.getPropertyValue('--_zoom');
  return { host, dialog, button, names, zoom };
}

const swipe = async (host: HTMLElement, across: number, pointerType: string): Promise<void> => {
  const stage = inside(host, '[part="stage"]');
  await point(stage, 'pointerdown', { clientX: 200, clientY: 100, pointerType });
  await point(stage, 'pointerup', { clientX: 200 + across, clientY: 104, pointerType });
};

// Two links of the page that open the lightbox.
async function linkedPage() {
  const { host } = await lightbox({ trigger: '.view' });
  const links = [1, 2].map(() => Object.assign(document.createElement('a'), { className: 'view', href: '#large' }));
  document.body.append(...links);
  return { host, links };
}

describe('what the lightbox works out', () => {
  it('goes through the steps of the zoom and stays at both ends', () => {
    expect([zoomFrom(1, 1), zoomFrom(2, 1), zoomFrom(4, 1), zoomFrom(1.5, -1), zoomFrom(1, -1)]).toEqual([1.5, 3, 4, 1, 1]);
  });

  it('keeps the middle of the view in the middle', () => {
    expect([keepMiddle(0, 400, 2), keepMiddle(200, 400, 0.5)]).toEqual([200, 0]);
  });

  it('takes a long way to the side as a swipe, and nothing else', () => {
    expect([swipeOf(-80, 10), swipeOf(80, -10), swipeOf(-30, 0), swipeOf(-80, 60)]).toEqual([1, -1, 0, 0]);
  });

  it('names an item by what it says about itself', () => {
    document.body.innerHTML = '<img alt="A harbor" data-caption="x"><iframe title="A map"></iframe><p data-caption="The plan."></p><p></p>';
    expect([...document.body.children].map(nameOf)).toEqual(['A harbor', 'A map', 'The plan.', '']);
    expect([...document.body.children].map(isPicture)).toEqual([true, false, false, false]);
  });

  it('stops a player, and loads a frame of another site again', () => {
    document.body.innerHTML = '<div><video></video><iframe src="about:blank"></iframe></div>';
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    const load = vi.spyOn(HTMLIFrameElement.prototype, 'setAttribute');
    quiet(document.body.firstElementChild ?? undefined);
    quiet(undefined);
    expect([pause.mock.calls.length, load.mock.calls]).toEqual([1, [['src', 'about:blank']]]);
    vi.restoreAllMocks();
  });
});

describe('a lightbox', () => {
  it('is closed at first, and opens the item it is told to', async () => {
    const { host, dialog } = await lightbox();
    const changes = heard(host, 'cf-item-change');
    expect(dialog.open).toBe(false);
    await host.show(3);
    await rendered();
    expect([dialog.open, dialog.heading, textsOf(host, '[part="caption"]'), changes]).toEqual([
      true,
      'Picture 3 of 3',
      ['The market.'],
      [{ current: 3 }],
    ]);
    expect(inside(host, 'slot').getAttribute('name')).toBe(host.children[2]?.getAttribute('slot'));
  });

  it('goes to the item before and after, and stops at both ends without an event', async () => {
    const { host, button } = await lightbox({ current: 2 });
    const changes = heard(host, 'cf-item-change');
    await click(button('next'));
    await click(button('next'));
    expect([button('next').getAttribute('aria-disabled'), button('previous').getAttribute('aria-disabled')]).toEqual(['true', null]);
    await press(inside(host, '[part="dialog"]'), ['ArrowLeft', 'Home', 'ArrowLeft', 'End']);
    expect(changes).toEqual([{ current: 3 }, { current: 2 }, { current: 1 }, { current: 3 }]);
  });

  it('turns the arrow keys around in a page that reads from right to left', async () => {
    const { host, dialog } = await lightbox({ current: 1 });
    host.style.direction = 'rtl';
    await press(dialog, 'ArrowLeft');
    expect(host.current).toBe(2);
  });

  it('leaves the keys of the browser and of the item alone', async () => {
    const { host, dialog } = await lightbox({ current: 1 }, '<video title="The tour"></video><img src="/a.jpg" alt="A harbor">');
    expect((await press(dialog, 'ArrowRight', { altKey: true })).defaultPrevented).toBe(false);
    expect((await press(dialog, 'Tab')).defaultPrevented).toBe(false);
    const event = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    Object.defineProperty(event, 'composedPath', { value: () => [host.children[0], dialog] });
    dialog.dispatchEvent(event);
    expect([event.defaultPrevented, host.current]).toEqual([false, 1]);
  });

  it('says the item after a move, and not when it opens', async () => {
    const { host, button } = await lightbox({ current: 1 });
    expect(textsOf(host, '[role="status"]')).toEqual(['']);
    await click(button('next'));
    expect(textsOf(host, '[role="status"]')).toEqual(['Picture 2 of 3: A bridge']);
  });

  it('closes with one event of its own, whoever closes it', async () => {
    const { host, dialog } = await lightbox({ current: 1 });
    const changes = heard(host, 'cf-item-change');
    const closes = heard(host, 'cf-close');
    await dialog.close('escape');
    await rendered();
    await rendered();
    expect([host.current, changes, closes]).toEqual([0, [{ current: 0 }], []]);
    await host.show();
    await host.close();
    expect(changes).toEqual([{ current: 0 }, { current: 1 }, { current: 0 }]);
  });

  it('has no buttons to move for one item, and none to zoom for what is no picture', async () => {
    expect((await lightbox({ current: 1 }, '<img src="/a.jpg" alt="A plan">')).names()).toEqual(['zoom-out-button', 'zoom-in-button']);
    const { names, dialog } = await lightbox({ current: 1, label: 'The tour' }, '<iframe title="A map"></iframe>');
    expect([names(), dialog.heading]).toEqual([[], 'The tour']);
  });

  it('opens nothing when the position has no item', async () => {
    expect((await lightbox({ current: 9 })).dialog.open).toBe(false);
  });
});

describe('the zoom of a picture', () => {
  it('has buttons, keys and a double press, and starts again with the next picture', async () => {
    const { host, dialog, button, zoom } = await lightbox({ current: 1 });
    expect([zoom(), button('zoom-out').getAttribute('aria-disabled')]).toEqual(['1', 'true']);
    await click(button('zoom-in'));
    await press(dialog, '+');
    expect([zoom(), inside(host, '[part="stage"]').getAttribute('tabindex')]).toEqual(['2', '0']);
    await press(dialog, '0');
    await point(inside(host, '[part="stage"]'), 'dblclick');
    expect(zoom()).toBe('2');
    await click(button('next'));
    expect([zoom(), host.current]).toEqual(['1', 2]);
  });

  it('gives the arrow keys to the picture while it is larger', async () => {
    const { host, dialog } = await lightbox({ current: 1 });
    const scrollBy = vi.fn<() => void>();
    Object.assign(inside(host, '[part="stage"]'), { scrollBy });
    await press(dialog, '+');
    await press(dialog, ['ArrowRight', 'ArrowDown']);
    expect([host.current, scrollBy.mock.calls]).toEqual([1, [[{ left: 80, top: 0 }], [{ left: 0, top: 80 }]]]);
  });
});

describe('a finger and a mouse on a picture', () => {
  it('goes on with a swipe of a finger, and not with a mouse', async () => {
    const { host } = await lightbox({ current: 1 });
    await swipe(host, -90, 'touch');
    expect(host.current).toBe(2);
    await swipe(host, -90, 'mouse');
    expect(host.current).toBe(2);
    await swipe(host, 90, 'touch');
    expect(host.current).toBe(1);
  });

  it('moves a larger picture with the mouse', async () => {
    const { host, dialog } = await lightbox({ current: 1 });
    const stage = inside(host, '[part="stage"]');
    const scrollBy = vi.fn<() => void>();
    Object.assign(stage, { scrollBy });
    await press(dialog, '+');
    await point(stage, 'pointerdown', { clientX: 200, clientY: 100, pointerType: 'mouse' });
    await point(stage, 'pointermove', { clientX: 170, clientY: 110, pointerType: 'mouse', buttons: 1 });
    expect(scrollBy.mock.calls).toEqual([[{ left: 30, top: -10, behavior: 'instant' }]]);
  });
});

describe('the elements of the page that open a lightbox', () => {
  it('open the item at their own place', async () => {
    const { host, links } = await linkedPage();
    expect((await click(links[1] ?? host)).defaultPrevented).toBe(true);
    expect(host.current).toBe(2);
  });

  it('stay links for a press that asks for a new tab', async () => {
    const { host, links } = await linkedPage();
    expect((await click(links[0] ?? host, { ctrlKey: true })).defaultPrevented).toBe(false);
    expect(host.current).toBe(0);
  });
});

// Full screen is a button only where the browser has it. The items stand in a slot of their own each, and the two settings show in the dialog and on a press.
checkContract(import.meta.dirname, samples, {
  parts: ['full-screen-button'],
  slots: [''],
  settings: ['label', 'trigger'],
  classes: ['cf-lightbox__stage--zoomed'],
});
