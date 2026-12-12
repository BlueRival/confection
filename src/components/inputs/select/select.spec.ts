import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './select.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, heard, inside, leave, point, press } from '../../../../spec-support/user.ts';
import { samples } from './select.samples.ts';

const FRUIT = [
  { value: 'apple', label: 'Apple' }, { value: 'banana', label: 'Banana', disabled: true }, { value: 'cherry', label: 'Cherry' }, { value: 'citron', label: 'Citron' },
];

interface SelectHost extends HTMLElement { value: string; open: boolean }

// The select of four fruits, its control, and the option that a screen reader is told is active.
async function fruit(settings: Record<string, unknown> = {}): Promise<{ host: SelectHost; control: HTMLElement; active: () => string | undefined }> {
  const host = await mountElement<SelectHost>('bx-select', { label: 'Fruit', options: FRUIT, ...settings });
  const control = inside(host, '[role="combobox"]');
  const active = (): string | undefined => {
    const id = control.getAttribute('aria-activedescendant');
    return id === null ? undefined : inside(host, `#${id} .bx-select__item-label`).textContent;
  };
  return { host, control, active };
}

describe('select', () => {
  it('renders bx-select with its defaults', async () => {
    const host = await mount('<bx-select></bx-select>');
    expect(host.classList.contains('hydrated')).toBe(true);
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
    await click(banana!);
    expect([host.value, host.open]).toEqual(['apple', true]);
    await click(cherry!);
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

  it('makes the option under the pointer active', async () => {
    const { host, control, active } = await fruit();
    await click(control);
    const [, banana, cherry] = allInside(host, '[role="option"]');
    await point(banana!, 'mousemove');
    expect(active()).toBe('Apple');
    await point(cherry!, 'mousemove');
    expect(active()).toBe('Cherry');
  });

  it('moves the focus to the control when its label is clicked', async () => {
    const { host, control } = await fruit();
    await click(inside(host, 'label'));
    expect(host.shadowRoot?.activeElement).toBe(control);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['autocomplete', 'name', 'optional', 'size'],
  classes: ['bx-select__item--active', 'bx-select__option'],
});
