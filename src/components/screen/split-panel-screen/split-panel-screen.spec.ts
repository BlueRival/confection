import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './split-panel-screen.tsx';
import './split-panel-trigger.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { layOut } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, point, press } from '../../../../spec-support/user.ts';
import { samples } from './split-panel-screen.samples.ts';

interface PanelHost extends HTMLElement {
  open: boolean;
  size: number;
  loading: boolean;
}

// A test with two panels states the layout twice. The last one is taken away first, so each puts back what it found.
const restores: Array<() => void> = [];
afterEach(() =>
  restores
    .splice(0)
    .toReversed()
    .forEach((restore) => restore()),
);

// A panel of this width in pixels, whose keyboard step is 10 pixels.
async function panel(settings: Record<string, SettingValue> = {}, html = ''): Promise<{ host: PanelHost; divider: HTMLElement }> {
  restores.push(layOut(0, 'none'));
  const host = await mountElement<PanelHost>('cf-split-panel-screen', { open: true, panelHeading: 'Details', size: 30, ...settings }, html);
  host.style.setProperty('--cf-space-200', '10px');
  return { host, divider: inside(host, '[role="separator"]') };
}

describe('split-panel-screen', () => {
  it('renders cf-split-panel-screen with its defaults', async () => {
    const host = await mount('<cf-split-panel-screen></cf-split-panel-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('split panel behavior', () => {
  it('resizes with the arrow keys, Home, End and Enter, within 20 and 50 percent, and tells the page each change once', async () => {
    const { host, divider } = await panel();
    const sizes = heard(host, 'cf-resize');
    await press(divider, 'ArrowLeft');
    expect([host.size, divider.getAttribute('aria-valuenow'), divider.getAttribute('aria-valuetext')]).toEqual([35, '35', 'Panel is 35 percent']);
    await press(divider, 'ArrowRight');
    expect(host.size).toBe(30);
    await press(divider, 'End');
    await press(divider, 'End');
    expect(host.size).toBe(50);
    await press(divider, 'Home');
    await press(divider, 'Home');
    expect(host.size).toBe(20);
    await press(divider, ['End', 'Enter']);
    expect(host.size).toBe(20);
    await press(divider, 'Enter');
    expect(host.size).toBe(50);
    expect(sizes).toEqual([{ size: 35 }, { size: 30 }, { size: 50 }, { size: 20 }, { size: 50 }, { size: 20 }, { size: 50 }]);
    expect((await press(divider, 'a')).defaultPrevented).toBe(false);
  });

  it('moves the panel with the vertical arrows when it sits at the bottom, and with reversed arrows in a right to left page', async () => {
    const { host, divider } = await panel({ variant: 'bottom' });
    await press(divider, 'ArrowUp');
    expect(host.size).toBe(50);
    await press(divider, 'ArrowDown');
    expect(host.size).toBe(25);
    await press(divider, 'ArrowLeft');
    expect(host.size).toBe(25);
    const { host: rtl, divider: rtlDivider } = await panel({}, '');
    rtl.style.direction = 'rtl';
    await press(rtlDivider, 'ArrowRight');
    expect(rtl.size).toBe(35);
  });

  it('resizes by dragging the divider, and stops when the pointer is released', async () => {
    const { host, divider } = await panel();
    const sizes = heard(host, 'cf-resize');
    await point(divider, 'pointermove', { clientX: 100 });
    expect(sizes).toEqual([]);
    await point(divider, 'pointerdown', { pointerId: 1 });
    expect(inside(host, 'section').hasAttribute('data-dragging')).toBe(true);
    await point(divider, 'pointermove', { clientX: 0 });
    expect(host.size).toBe(50);
    await point(divider, 'pointerup');
    expect(inside(host, 'section').hasAttribute('data-dragging')).toBe(false);
    await point(divider, 'pointermove', { clientX: 100 });
    expect(sizes).toEqual([{ size: 50 }]);
  });

  // The body is 200 pixels wide from 16 and 40 pixels high from 0.
  it.each([
    ['the side', {}, 'ltr', { clientX: 136 }, 40],
    ['the side of a right to left page', {}, 'rtl', { clientX: 96 }, 40],
    ['the bottom', { variant: 'bottom' }, 'ltr', { clientY: 28 }, 30],
  ])('follows the pointer when the panel is at %s', async (_place, settings, direction, pointer, size) => {
    const { host, divider } = await panel({ ...settings, size: 25 });
    host.style.direction = direction;
    await point(divider, 'pointerdown', { pointerId: 1 });
    await point(divider, 'pointermove', pointer);
    expect(host.size).toBeCloseTo(size);
  });

  it('closes with the close button and the back button, tells the page once, and puts the focus back on the control that was used', async () => {
    const { host } = await panel({ loading: true });
    const closes = heard(host, 'cf-close');
    // The DOM here does not send a click on slotted content through the slot, so the control that was used sits in the main region itself.
    const used = inside(host, '.cf-split-panel-screen__main');
    used.setAttribute('tabindex', '0');
    await click(used);
    await click(inside(host, '[part="close-button"]'));
    expect([host.open, host.loading, closes.length, host.shadowRoot?.activeElement === used]).toEqual([false, false, 1, true]);
    expect(inside(host, 'section').getAttribute('data-panel')).toBe('closed');
    host.open = true;
    await click(used);
    await click(inside(host, '[part="back"]'));
    expect([host.open, closes.length]).toEqual([false, 2]);
  });

  it('moves the focus to the title when the panel opens, and names the panel by it', async () => {
    const { host } = await panel({ open: false, headingLevel: 3 });
    host.open = true;
    await click(host);
    const title = inside(host, '[part="title"]');
    expect([title.localName, title.textContent, host.shadowRoot?.activeElement === title]).toEqual(['h3', 'Details', true]);
    expect(inside(host, 'aside').getAttribute('aria-labelledby')).toBe(title.id);
  });

  it('shows a loading placeholder in place of the panel body, and says the status and label to a screen reader', async () => {
    const { host } = await panel({ loading: true, status: 'Showing the details', label: 'Projects', loadingLabel: 'Fetching' });
    expect(Reflect.get(inside(host, '[part="panel-body"] cf-skeleton-loader'), 'label')).toBe('Fetching');
    expect(host.shadowRoot?.querySelector('slot[name="panel"]')).toBeNull();
    expect([inside(host, '[role="status"]').textContent, inside(host, 'section').getAttribute('aria-label')]).toEqual([
      'Showing the details',
      'Projects',
    ]);
    host.loading = false;
    await click(host);
    expect(host.shadowRoot?.querySelector('slot[name="panel"]')).not.toBeNull();
  });

  it('closes with Escape in the panel only when the panel replaces the main content', async () => {
    const { host } = await panel();
    const closes = heard(host, 'cf-close');
    await press(inside(host, 'aside'), 'Escape');
    expect([host.open, closes.length]).toEqual([true, 0]);
    inside(host, '.cf-split-panel-screen__main').style.display = 'none';
    await press(inside(host, 'aside'), 'Escape');
    expect([host.open, closes.length]).toEqual([false, 1]);
  });

  it('marks the trigger of the shown record as expanded for a screen reader, and speaks its action', async () => {
    const trigger = await mountElement('cf-split-panel-trigger', { expanded: true, action: 'Show more' }, 'storefront');
    expect([inside(trigger, 'button').getAttribute('aria-expanded'), inside(trigger, '[part="hidden-text"]').textContent]).toEqual([
      'true',
      '. Show more',
    ]);
    Reflect.set(trigger, 'expanded', false);
    await click(trigger);
    expect(inside(trigger, 'button').getAttribute('aria-expanded')).toBe('false');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['loadingLabel'],
  classes: ['cf-split-panel-screen__trigger'],
});
