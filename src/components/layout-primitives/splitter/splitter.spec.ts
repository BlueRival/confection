import { afterEach, describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { layOut } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { heard, inside, point, press, send } from '../../../../spec-support/user.ts';
import './splitter.tsx';
import { samples } from './splitter.samples.ts';

interface SplitterHost extends HTMLElement {
  size: number;
}

const restores: Array<() => void> = [];
afterEach(() =>
  restores
    .splice(0)
    .toReversed()
    .forEach((restore) => restore()),
);

// A splitter whose box is 200 pixels wide from 16, and 40 pixels high from 0. One step of the keyboard is 10 pixels.
async function splitter(settings: Record<string, SettingValue> = {}): Promise<{ host: SplitterHost; handle: HTMLElement }> {
  restores.push(layOut(0, 'none'));
  const host = await mountElement<SplitterHost>('cf-splitter', { size: 40, ...settings }, '');
  host.style.setProperty('--cf-space-200', '10px');
  return { host, handle: inside(host, '[role="separator"]') };
}

describe('splitter', () => {
  it('gives each pane its part of the space, and says the size on the handle', async () => {
    const { host, handle } = await splitter({ label: 'Resize the list', min: 25, max: 60 });
    const { style } = inside(host, '[part="base"]');
    expect([style.getPropertyValue('--_start'), style.getPropertyValue('--_end')]).toEqual(['40fr', '60fr']);
    const said = ['aria-label', 'aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-orientation', 'aria-controls'];
    expect(said.map((name) => handle.getAttribute(name))).toEqual(['Resize the list', '40', '25', '60', 'vertical', 'start']);
  });

  it('keeps a size that the page sets within the limits', async () => {
    const { handle } = await splitter({ size: 95 });
    expect(handle.getAttribute('aria-valuenow')).toBe('80');
  });

  it('moves with the arrow keys, Home, End and Enter, and tells the page each change once', async () => {
    const { host, handle } = await splitter();
    const sizes = heard(host, 'cf-resize');
    await press(handle, ['ArrowRight', 'ArrowLeft', 'End', 'End', 'Home', 'Enter', 'Enter']);
    expect(sizes).toEqual([{ size: 45 }, { size: 40 }, { size: 80 }, { size: 20 }, { size: 50 }, { size: 20 }]);
    expect((await press(handle, 'ArrowDown')).defaultPrevented).toBe(false);
  });

  it('switches between the smallest size and the one before with a double click', async () => {
    const { host, handle } = await splitter({ size: 60 });
    await send(handle, new MouseEvent('dblclick', { bubbles: true }));
    expect(host.size).toBe(20);
    await send(handle, new MouseEvent('dblclick', { bubbles: true }));
    expect(host.size).toBe(60);
  });

  it('moves with the up and down keys when the panes are above each other', async () => {
    const { host, handle } = await splitter({ orientation: 'vertical' });
    await press(handle, 'ArrowDown');
    expect(host.size).toBe(65);
    await press(handle, ['ArrowUp', 'ArrowUp']);
    expect(host.size).toBe(20);
  });

  it('turns the arrow keys around in a right to left page', async () => {
    const { host, handle } = await splitter();
    host.style.direction = 'rtl';
    await press(handle, 'ArrowLeft');
    expect(host.size).toBe(45);
  });

  it.each([
    ['side by side', {}, 'ltr', { clientX: 76 }, 30],
    ['side by side in a right to left page', {}, 'rtl', { clientX: 76 }, 70],
    ['above each other', { orientation: 'vertical' }, 'ltr', { clientY: 28 }, 70],
  ])('follows the pointer with the panes %s, until it is let go', async (_place, settings, direction, pointer, size) => {
    const { host, handle } = await splitter(settings);
    host.style.direction = direction;
    await point(handle, 'pointermove', pointer);
    expect(host.size).toBe(40);
    await point(handle, 'pointerdown', { pointerId: 1 });
    await point(handle, 'pointermove', pointer);
    expect(host.size).toBeCloseTo(size);
    expect(inside(host, '[part="base"]').classList.contains('cf-splitter--held')).toBe(true);
    await point(handle, 'pointerup');
    await point(handle, 'pointermove', { clientX: 116, clientY: 20 });
    expect(host.size).toBeCloseTo(size);
  });
});

// The class is there only while the user holds the handle.
checkContract(import.meta.dirname, samples, { classes: ['cf-splitter--held'] });
