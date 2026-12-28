import { describe, expect, it, vi } from 'vitest';
import { mount, ready, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './select.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, heard, inside, leave, point, press, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './select.samples.ts';

const FRUIT = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'citron', label: 'Citron' },
];

interface SelectHost extends HTMLElement {
  value: string;
  open: boolean;
}

const nextFrame = (): Promise<void> =>
  new Promise((resolve) => {
    requestAnimationFrame(() => resolve());
  });

// The select of four fruits, its control, and the option that a screen reader is told is active.
async function fruit(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: SelectHost; control: HTMLElement; active: () => string | undefined }> {
  const host = await mountElement<SelectHost>('cf-select', { label: 'Fruit', options: FRUIT, ...settings });
  const control = inside(host, '[role="combobox"]');
  const active = (): string | undefined => {
    const id = control.getAttribute('aria-activedescendant');
    return id === null ? undefined : inside(host, `#${id} .cf-select__item-label`).textContent;
  };
  return { host, control, active };
}

describe('select', () => {
  it('renders cf-select with its defaults', async () => {
    const host = await mount('<cf-select></cf-select>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('draws the name of a font in that font, in the list and once it is chosen', async () => {
    const fonts = [
      { value: 'none', label: 'No choice' },
      { value: 'inter', label: 'Inter', font: 'Inter, sans-serif' },
    ];
    const { host } = await fruit({ options: fonts, value: 'inter' });
    const fontOf = (selector: string): string[] => allInside(host, selector).map((label) => label.style.fontFamily);
    expect(fontOf('.cf-select__item-label')).toEqual(['', 'Inter, sans-serif']);
    expect(fontOf('.cf-select__value')).toEqual(['Inter, sans-serif']);
    Object.assign(host, { value: 'none' });
    await rendered();
    expect(fontOf('.cf-select__value')).toEqual(['']);
  });

  it('opens and moves with the keys, skips a disabled option, and says which option is active', async () => {
    const { control, active } = await fruit();
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'PageUp', 'PageDown']) {
      await press(control, key);
      steps.push(active());
    }
    expect(steps).toEqual(['Apple', 'Cherry', 'Citron', 'Citron', 'Cherry', 'Apple', 'Citron', 'Apple', 'Citron']);
    expect(control.getAttribute('aria-expanded')).toBe('true');
  });

  it.each(['Enter', ' ', 'Tab'])('chooses the active option with the key "%s", and tells the page once', async (key) => {
    const { host, control } = await fruit();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await press(control, ['ArrowDown', 'ArrowDown', key]);
    expect([host.value, host.open, internalsOf(host).value]).toEqual(['cherry', false, 'cherry']);
    expect([inputs.length, changes.length]).toEqual([1, 1]);
    await press(control, ['ArrowDown', key]);
    expect(changes).toHaveLength(1);
  });

  it('closes with Escape, and with a press outside, and keeps the value', async () => {
    const { host, control } = await fruit();
    await press(control, ['ArrowDown', 'ArrowDown', 'Escape']);
    expect([host.open, host.value]).toEqual([false, 'apple']);
    await click(control);
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect([host.open, host.value]).toEqual([false, 'apple']);
  });

  it('goes to the option that the typed letters start', async () => {
    const { control, active } = await fruit();
    await press(control, ['c', 'i']);
    expect(active()).toBe('Citron');
  });

  it('chooses the option that is clicked, and not a disabled one', async () => {
    const { host, control } = await fruit();
    await click(control);
    const [, banana, cherry] = allInside(host, '[role="option"]');
    await click(present(banana));
    expect([host.value, host.open]).toEqual(['apple', true]);
    await click(present(cherry));
    expect([host.value, host.open]).toEqual(['cherry', false]);
  });

  it('chooses the active option when the focus leaves', async () => {
    const { host, control } = await fruit();
    await press(control, ['ArrowDown', 'End']);
    await leave(control);
    expect([host.value, host.open]).toEqual(['citron', false]);
  });

  it('is not valid without a choice when it is required, and does not open when it is disabled', async () => {
    const { host } = await fruit({ required: true, placeholder: 'Pick a fruit' });
    expect(internalsOf(host).validationMessage).toBe('Choose an option');
    const off = await fruit({ disabled: true });
    await click(off.control);
    await press(off.control, 'ArrowDown');
    expect(off.host.open).toBe(false);
  });

  it('closes when the control is clicked again, and chooses the active option with Alt and ArrowUp', async () => {
    const { host, control } = await fruit();
    await click(control);
    expect(host.open).toBe(true);
    await click(control);
    expect([host.open, host.value]).toEqual([false, 'apple']);
    await press(control, ['ArrowDown', 'ArrowDown']);
    await press(control, 'ArrowUp', { altKey: true });
    expect([host.open, host.value]).toEqual([false, 'cherry']);
  });

  it('opens on Home and End with the first and the last enabled option active', async () => {
    const { host, control, active } = await fruit();
    await press(control, 'End');
    expect([host.open, active()]).toEqual([true, 'Citron']);
    await press(control, 'Escape');
    await press(control, 'Home');
    expect([host.open, active()]).toEqual([true, 'Apple']);
  });

  it('shows a given error as the validity, and drops it when the error is cleared', async () => {
    const { host } = await fruit({ error: 'Not available' });
    expect(internalsOf(host).validationMessage).toBe('Not available');
    Reflect.set(host, 'error', '');
    await rendered();
    expect(internalsOf(host).validationMessage).toBe('');
  });

  it('goes to the next option that starts with a letter when the letter is typed again', async () => {
    const { control, active } = await fruit();
    await press(control, 'ArrowDown');
    const steps: Array<string | undefined> = [];
    for (const key of ['c', 'c', 'c']) {
      await press(control, key);
      steps.push(active());
    }
    expect(steps).toEqual(['Cherry', 'Citron', 'Cherry']);
  });

  it('keeps the focus in the control while an option is pressed', async () => {
    const { host, control } = await fruit();
    await click(control);
    expect((await point(present(allInside(host, '[role="option"]')[2]), 'mousedown')).defaultPrevented).toBe(true);
  });

  it('scrolls its list, down and up, until the active option is in view', async () => {
    const { host, control } = await fruit();
    const list = inside(host, '[role="listbox"]');
    Object.defineProperty(list, 'clientHeight', { value: 50 });
    allInside(host, '[role="option"]').forEach((option, index) => {
      Object.defineProperties(option, { offsetTop: { value: index * 30 }, offsetHeight: { value: 30 } });
    });
    const tops: number[] = [];
    for (const key of ['ArrowDown', 'End', 'Home']) {
      await press(control, key);
      tops.push(list.scrollTop);
    }
    expect(tops).toEqual([0, 70, 0]);
  });

  it.each(['scroll', 'resize'])('moves its open list with the control on a %s of the window', async (name) => {
    const { host, control } = await fruit();
    const { places, restore } = placeBoxes({ '[role="combobox"]': [16, 100, 200, 40], '[role="listbox"]': [0, 0, 200, 300] });
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(Object({ fontSize: '16px', getPropertyValue: () => '8px' }));
    try {
      await click(control);
      places['[role="combobox"]'] = [36, 60, 200, 40];
      await send(window, new Event(name));
      await nextFrame();
      const { left, top } = inside(host, '[role="listbox"]').style;
      expect([left, top]).toEqual(['36px', '108px']);
    } finally {
      vi.restoreAllMocks();
      restore();
    }
  });

  // The list has its place on the page and not in the window, so the browser moves it with the control and no script chases it.
  it('keeps its open list at the same place of the page while the page scrolls', async () => {
    const { places, restore } = placeBoxes({ '[role="combobox"]': [16, 100, 200, 40], '[role="listbox"]': [0, 0, 200, 300] });
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(Object({ fontSize: '16px', getPropertyValue: () => '8px' }));
    const scrollY = vi.spyOn(window, 'scrollY', 'get').mockReturnValue(500);
    const scrollX = vi.spyOn(window, 'scrollX', 'get').mockReturnValue(30);
    try {
      const { host } = await fruit({ open: true });
      const { style } = inside(host, '[role="listbox"]');
      expect([style.left, style.top]).toEqual(['46px', '648px']);
      scrollY.mockReturnValue(560);
      scrollX.mockReturnValue(40);
      places['[role="combobox"]'] = [6, 40, 200, 40];
      await send(window, new Event('scroll'));
      await nextFrame();
      expect([style.left, style.top]).toEqual(['46px', '648px']);
    } finally {
      vi.restoreAllMocks();
      restore();
    }
  });

  it('makes the option under the pointer active', async () => {
    const { host, control, active } = await fruit();
    await click(control);
    const [, banana, cherry] = allInside(host, '[role="option"]');
    await point(present(banana), 'mousemove');
    expect(active()).toBe('Apple');
    await point(present(cherry), 'mousemove');
    expect(active()).toBe('Cherry');
  });

  it('moves the focus to the control when its label is clicked', async () => {
    const { host, control } = await fruit();
    await click(inside(host, 'label'));
    expect(host.shadowRoot?.activeElement).toBe(control);
  });

  // The window is 800 pixels tall, the control 40 and the list 300. The list keeps 8 pixels from the control.
  it.each([
    { where: 'under the control, with room there', top: 100, list: '148px', limit: '644px' },
    { where: 'above the control, with more room there', top: 700, list: '392px', limit: '684px' },
    { where: 'at its full height under a control that is below the window', top: 5000, list: '5048px', limit: '300px' },
  ])('opens the list $where', async ({ top, list, limit }) => {
    const { restore } = placeBoxes({ '[role="combobox"]': [16, top, 200, 40], '[role="listbox"]': [0, 0, 200, 300] });
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(Object({ fontSize: '16px', getPropertyValue: () => '8px' }));
    try {
      const { host } = await fruit({ open: true });
      const { style } = inside(host, '[role="listbox"]');
      expect([style.top, style.maxBlockSize]).toEqual([list, limit]);
    } finally {
      vi.restoreAllMocks();
      restore();
    }
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-select', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([
    await rests({ placeholder: 'Choose a fruit', options: [{ value: 'a', label: 'Apple' }] }),
    await rests({ placeholder: 'Choose a fruit', value: 'a', options: [{ value: 'a', label: 'Apple' }] }),
  ]).toEqual([true, false]);
});

describe('select with keys and focus that change nothing', () => {
  it('stays open on a key it has no use for, and leaves that key to the browser', async () => {
    const { host, control, active } = await fruit();
    await press(control, 'ArrowDown');
    const event = await press(control, 'Shift');
    expect([event.defaultPrevented, host.open, active()]).toEqual([false, true, 'Apple']);
  });

  it('keeps its value when the focus leaves while the list is closed', async () => {
    const { host, control } = await fruit({ value: 'cherry' });
    const changes = heard(host, 'change');
    await leave(control);
    expect([host.value, host.open, changes]).toEqual(['cherry', false, []]);
  });

  it('ignores a resize of the window that comes before its first drawing, when it is already open', async () => {
    const select = document.createElement('cf-select');
    select.setAttribute('label', 'Fruit');
    select.setAttribute('open', '');
    document.body.replaceChildren(select);
    window.dispatchEvent(new Event('resize'));
    expect(select.shadowRoot?.querySelector('[role="listbox"]')).toBeNull();
    await ready(select);
    expect(inside(select, '[role="listbox"]')).toBeDefined();
  });

  it('closes on Tab when it has no options to choose from', async () => {
    const { host, control } = await fruit({ options: [] });
    await press(control, 'ArrowDown');
    await press(control, 'Tab');
    expect(host.open).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['autocomplete', 'name', 'optional'],
  classes: ['cf-select__item--active', 'cf-select__option'],
});
