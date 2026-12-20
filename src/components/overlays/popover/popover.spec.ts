import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove, placeBoxes, type Place } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './popover.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, leave, point, press, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './popover.samples.ts';

const doNothing = (): void => undefined;

interface PopoverHost extends HTMLElement {
  open: boolean;
  show: () => Promise<void>;
  close: (reason?: string) => Promise<void>;
}

const CONTENT = '<a href="/owner">Owner page</a><button slot="footer">Copy</button>';

// A closed popover with its default trigger, and the events that it sends.
async function closed(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: PopoverHost; trigger: HTMLElement; panel: HTMLElement; opened: SettingValue[]; closes: SettingValue[] }> {
  const host = await mountElement<PopoverHost>('cf-popover', { heading: 'Project owner', ...settings }, CONTENT);
  return {
    host,
    trigger: inside(host, '.cf-popover__default-trigger'),
    panel: inside(host, '[role="dialog"]'),
    opened: heard(host, 'cf-open'),
    closes: heard(host, 'cf-close'),
  };
}

describe('popover', () => {
  it('renders cf-popover with its defaults', async () => {
    const host = await mount('<cf-popover></cf-popover>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const shown = async (one: HTMLElement): Promise<boolean> => {
  await send(inside(one, 'slot[name="footer"]'), new Event('slotchange'));
  return !inside(one, '[part="footer"]').hidden;
};

describe('using a popover', () => {
  it('opens when the trigger is clicked, moves the focus in, and tells the page once', async () => {
    const { host, trigger, opened } = await closed();
    expect([trigger.getAttribute('aria-expanded'), trigger.getAttribute('aria-haspopup')]).toEqual(['false', 'dialog']);
    await click(trigger);
    expect(host.open).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-controls')).toBe(inside(host, '[role="dialog"]').id);
    expect(opened).toHaveLength(1);
    expect(host.shadowRoot?.activeElement ?? document.activeElement).toBe(host.querySelector('a'));
  });

  it('stays open when the focus leaves to nothing, as when the window loses it', async () => {
    const { host, closes } = await closed();
    await host.show();
    await leave(inside(host, '[role="dialog"]'), null);
    expect([host.open, closes]).toEqual([true, []]);
  });

  it('closes with Escape and gives the focus back to the trigger, and says why', async () => {
    const { host, trigger, closes } = await closed();
    await click(trigger);
    const event = await press(host, 'Escape');
    expect([host.open, event.defaultPrevented, closes]).toEqual([false, true, [{ reason: 'escape' }]]);
    expect(host.shadowRoot?.activeElement).toBe(trigger);
    await press(host, 'Escape');
    expect(closes).toHaveLength(1);
  });

  it('closes with the close button, with the trigger, and with a press outside, each with its reason', async () => {
    const { host, trigger, closes } = await closed({ closable: true });
    await click(trigger);
    await click(trigger);
    expect(host.shadowRoot?.activeElement).not.toBe(trigger);
    await click(trigger);
    await click(inside(host, '[part="close-button"]'));
    await click(trigger);
    await point(present(host.querySelector('a')), 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(closes).toEqual([{ reason: 'trigger' }, { reason: 'close-button' }, { reason: 'outside' }]);
  });

  it('closes when the focus moves out of it, and stays open when the focus moves inside', async () => {
    const { host, trigger, panel, closes } = await closed();
    await click(trigger);
    await leave(panel, host.querySelector('a'));
    expect(host.open).toBe(true);
    const elsewhere = document.body.appendChild(document.createElement('button'));
    await leave(panel, elsewhere);
    expect([host.open, closes]).toEqual([false, [{ reason: 'focus-out' }]]);
    elsewhere.remove();
  });

  it('opens with show and closes with close, with the reason given or "method"', async () => {
    const { host, closes } = await closed();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    await host.close();
    await rendered();
    await host.show();
    await rendered();
    await host.close('done');
    await rendered();
    await host.close();
    await rendered();
    await host.show();
    await rendered();
    host.open = false;
    await rendered();
    await rendered();
    expect(closes).toEqual([{ reason: 'method' }, { reason: 'done' }, { reason: 'method' }]);
  });

  it('shows the footer only when it has something in it', async () => {
    const { host } = await closed();
    const bare = await mountElement<PopoverHost>('cf-popover', {}, 'Text');
    expect([await shown(host), await shown(bare)]).toEqual([true, false]);
  });

  it('names the panel by its heading, or by its label, and shows the close button only when asked', async () => {
    const titled = await closed({ closable: true, label: 'Ignored' });
    expect(titled.panel.getAttribute('aria-labelledby')).toBe(inside(titled.host, '[part="heading"]').id);
    expect(titled.panel.hasAttribute('aria-label')).toBe(false);
    expect(inside(titled.host, '[part="close-button"]').getAttribute('aria-label')).toBe('Close');
    const labelled = await mountElement<PopoverHost>('cf-popover', { label: 'Project details' }, 'Text');
    const panel = inside(labelled, '[role="dialog"]');
    expect([panel.getAttribute('aria-label'), panel.hasAttribute('aria-labelledby'), labelled.shadowRoot?.querySelector('[part="header"]')]).toEqual([
      'Project details',
      false,
      null,
    ]);
  });
});

// The page of a spec file loads no stylesheet, so the lengths that the popover reads from its styles are given here: every length it asks for is 8 pixels.
const styled = (direction: string): void => {
  vi.spyOn(window, 'getComputedStyle').mockReturnValue(
    Object.assign(Object.create(null), {
      direction,
      fontSize: '16px',
      getPropertyValue: () => '8px',
    }),
  );
};

describe('where a popover opens', () => {
  let restore = doNothing;
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    restore();
  });

  // An open popover with a panel of 300 by 200 pixels, its trigger in the given box, and the call that changes a box while it is open.
  async function placed(
    placement: string,
    trigger: Place,
    direction = 'ltr',
  ): Promise<{ host: PopoverHost; panel: HTMLElement; place: (selector: string, box: Place) => void }> {
    styled(direction);
    const layout = placeBoxes({ '.cf-popover': trigger, '.cf-popover__panel': [0, 0, 300, 200] });
    restore = layout.restore;
    const host = await mountElement<PopoverHost>('cf-popover', { heading: 'Project owner', placement, open: true }, CONTENT);
    return {
      host,
      panel: inside(host, '[role="dialog"]'),
      place: (selector, box) => {
        layout.places[selector] = box;
      },
    };
  }

  it.each([
    { where: 'a start panel near the right edge moves left', placement: 'start', left: 1200, direction: 'ltr', shift: '-228px' },
    { where: 'an end panel near the left edge moves right', placement: 'end', left: 10, direction: 'ltr', shift: '238px' },
    { where: 'a centered panel with room on both sides stays', placement: 'center', left: 640, direction: 'ltr', shift: '0px' },
    {
      where: 'a start panel of a page that reads from the right lines up with the right edge of the trigger',
      placement: 'start',
      left: 10,
      direction: 'rtl',
      shift: '238px',
    },
  ])('keeps the panel in the window: $where', async ({ placement, left, direction, shift }) => {
    const { panel } = await placed(placement, [left, 100, 60, 40], direction);
    expect(panel.style.getPropertyValue('--_shift')).toBe(shift);
  });

  it('is placed again when the page scrolls and when its content grows, for as long as it is open', async () => {
    const resize = mockResizes();
    const { host, place } = await placed('start', [100, 500, 60, 40]);
    const above = (): boolean => present(inside(host, '[role="dialog"]').parentElement).classList.contains('cf-popover--above');
    expect(above()).toBe(false);
    place('.cf-popover__panel', [0, 0, 300, 400]);
    await resize();
    expect(above()).toBe(true);
    place('.cf-popover', [100, 50, 60, 40]);
    await send(window, new Event('scroll'));
    expect(above()).toBe(false);
  });

  it('moves the focus in and tells the page only when the panel is drawn', async () => {
    const resize = mockResizes();
    const { host, trigger, panel, opened } = await closed();
    let isDrawn = false;
    Object.defineProperty(panel, 'checkVisibility', { value: () => isDrawn });
    await click(trigger);
    expect([opened, document.activeElement === host.querySelector('a')]).toEqual([[], false]);
    isDrawn = true;
    await resize();
    await vi.waitFor(() => expect([opened.length, document.activeElement === host.querySelector('a')]).toEqual([1, true]));
  });

  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'start', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'start', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    styled('ltr');
    const open = (): Promise<HTMLElement> =>
      mount(`<cf-popover heading="Project owner" trigger-label="Details" placement="${placement}" open>The team owns the project.</cf-popover>`);
    expect(await opensAbove(open, top, { surface: 'cf-popover__panel', above: 'cf-popover--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-popover--above'],
});
