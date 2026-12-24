import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './transfer-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './transfer-list.samples.ts';

checkContract(import.meta.dirname, samples, { settings: ['name', 'required'] });

const ITEMS = [
  { value: 'a', label: 'Ana' },
  { value: 'b', label: 'Ben' },
  { value: 'c', label: 'Chen' },
  { value: 'd', label: 'Dana', disabled: true },
];

const panels = (host: HTMLElement): string[][] =>
  allInside(host, '[part="panel"]').map((panel) => [...panel.querySelectorAll('[part="item"]')].map((item) => item.textContent));
const counts = (host: HTMLElement): string[] => textsOf(host, '[part="count"]');
const boxes = (host: HTMLElement): HTMLInputElement[] => allInside(host, 'input') as HTMLInputElement[];

async function tick(host: HTMLElement, id: string, on = true): Promise<void> {
  const box = inside<HTMLInputElement>(host, id);
  box.checked = on;
  await send(box, new Event('input', { bubbles: true, composed: true }));
  await send(box, new Event('change', { bubbles: true }));
}

describe('transfer-list', () => {
  it('moves the checked items in the order they are added, and gives them to the form', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS, value: ['c'], name: 'people' });
    const sent: FormDataEntryValue[][] = [];
    host.addEventListener('change', () => {
      sent.push((internalsOf(host).value as FormData).getAll('people'));
    });
    await tick(host, '#item-0');
    await click(inside(host, '[part="add"]'));
    expect(panels(host)).toEqual([
      ['Ben', 'Dana'],
      ['Chen', 'Ana'],
    ]);
    expect(sent).toEqual([['c', 'a']]);
  });

  it('moves items back to their own place in the first list', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS, value: ['b', 'a'] });
    await tick(host, '#item-0');
    await click(inside(host, '[part="remove"]'));
    expect([panels(host), Reflect.get(host, 'value')]).toEqual([[['Ana', 'Chen', 'Dana'], ['Ben']], ['b']]);
  });

  it('tells the page once for each move, and not when an item is only checked', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS });
    const events = [heard(host, 'input'), heard(host, 'change')];
    const lengths = (): number[] => events.map((list) => list.length);
    await tick(host, '#item-0');
    await tick(host, '#item-1');
    expect(lengths()).toEqual([0, 0]);
    await click(inside(host, '[part="add"]'));
    expect(lengths()).toEqual([1, 1]);
  });

  it('counts each list in the language of the page', async () => {
    defineLanguage('es', spanish);
    const host = await mountElement('cf-transfer-list', { items: ITEMS, value: ['c'], lang: 'es' });
    expect(counts(host)).toEqual(['0 de 3 seleccionados', '0 de 1 seleccionados']);
  });

  it('leaves a moved item unchecked, counts each list, and says where the items went', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS, value: ['c'], chosenLabel: 'Shown' });
    await tick(host, '#item-0');
    await tick(host, '#item-1');
    expect(counts(host)).toEqual(['2 of 3 selected', '0 of 1 selected']);
    await click(inside(host, '[part="add"]'));
    expect(counts(host)).toEqual(['0 of 1 selected', '0 of 3 selected']);
    expect(textsOf(host, '[aria-live]')).toEqual(['2 moved to Shown. Shown now has 3.']);
  });

  it('checks every item of one list that can move, then none of them', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS, value: ['c'] });
    const all = inside<HTMLInputElement>(host, '#available-all');
    await tick(host, '#item-1');
    expect([all.checked, all.indeterminate]).toEqual([false, true]);
    await tick(host, '#available-all');
    expect([counts(host), all.checked, all.indeterminate]).toEqual([['2 of 3 selected', '0 of 1 selected'], true, false]);
    await tick(host, '#available-all', false);
    expect(counts(host)).toEqual(['0 of 3 selected', '0 of 1 selected']);
  });

  it('keeps focus on a button that has nothing left to move, and that button does nothing', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS });
    const add = inside<HTMLButtonElement>(host, '[part="add"]');
    const changes = heard(host, 'change');
    await tick(host, '#item-0');
    expect(add.getAttribute('aria-disabled')).toBeNull();
    add.focus();
    await click(add);
    await click(add);
    expect([add.disabled, add.getAttribute('aria-disabled'), present(host.shadowRoot).activeElement === add, changes.length]).toEqual([
      false,
      'true',
      true,
      1,
    ]);
  });

  it('does not move a checked item that has become disabled', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS });
    await tick(host, '#item-0');
    Reflect.set(
      host,
      'items',
      ITEMS.map((item) => ({ ...item, disabled: true })),
    );
    await rendered();
    await click(inside(host, '[part="add"]'));
    expect([panels(host)[1], counts(host)[0]]).toEqual([[], '0 of 4 selected']);
  });

  it('keeps a disabled item in its list, and blocks everything when the control is disabled', async () => {
    const host = await mountElement('cf-transfer-list', { items: ITEMS });
    expect(
      boxes(host)
        .filter((box) => box.disabled)
        .map((box) => box.id),
    ).toEqual(['item-3', 'chosen-all']);
    Reflect.set(host, 'disabled', true);
    await rendered();
    expect(boxes(host).every((box) => box.disabled)).toBe(true);
    expect(inside<HTMLButtonElement>(host, '[part="add"]').disabled).toBe(true);
  });

  it('is invalid while it is required and nothing is chosen, and goes back to its first items on reset', async () => {
    const host = await mount<
      HTMLElement & {
        items: SettingValue;
        value: string[];
        formResetCallback(): void;
      }
    >('<cf-transfer-list required value="b, a"></cf-transfer-list>');
    host.items = ITEMS;
    await rendered();
    expect(panels(host)[1]).toEqual(['Ben', 'Ana']);
    host.value = [];
    await rendered();
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
    expect(textsOf(host, '[part="empty"]')).toEqual(['No items']);
    host.formResetCallback();
    await rendered();
    expect([panels(host)[1], internalsOf(host).validity['valueMissing']]).toEqual([['Ben', 'Ana'], undefined]);
  });
});
