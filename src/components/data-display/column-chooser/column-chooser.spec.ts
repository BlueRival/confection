import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './column-chooser.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, leave, point, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './column-chooser.samples.ts';

const COLUMNS = [
  { key: 'name', label: 'Name', locked: true },
  { key: 'owner', label: 'Owner' },
  { key: 'region', label: 'Region' },
  { key: 'cost', label: 'Cost' },
];

interface ChooserHost extends HTMLElement {
  open: boolean;
}

// The hidden keys. The setting is named like the hidden attribute of every element, so it is read by name.
const hiddenOf = (host: HTMLElement): SettingValue => Reflect.get(host, 'hidden');

// The chooser of four columns, its trigger button, and its checkboxes.
async function chooser(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: ChooserHost; trigger: HTMLElement; boxes: () => HTMLInputElement[] }> {
  const host = await mountElement<ChooserHost>('cf-column-chooser', { columns: COLUMNS, ...settings });
  return { host, trigger: inside(host, '[part="trigger"]'), boxes: () => allInside(host, 'input[type="checkbox"]') as HTMLInputElement[] };
}

describe('column-chooser', () => {
  it('renders cf-column-chooser with its defaults', async () => {
    const host = await mount('<cf-column-chooser></cf-column-chooser>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens and closes with the button, and tells a screen reader which', async () => {
    const { host, trigger } = await chooser();
    expect([host.open, trigger.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    await click(trigger);
    expect([host.open, trigger.getAttribute('aria-expanded')]).toEqual([true, 'true']);
    expect(trigger.getAttribute('aria-controls')).toBe(inside(host, '[part="panel"]').id);
    await click(trigger);
    expect(host.open).toBe(false);
  });

  it('closes with Escape and gives the focus back to the button, and with a press outside or a focus that leaves', async () => {
    const { host, trigger } = await chooser({ open: true });
    await press(inside(host, 'input'), 'Escape');
    expect([host.open, host.shadowRoot?.activeElement]).toEqual([false, trigger]);
    await press(trigger, 'Escape');
    expect(host.open).toBe(false);
    await click(trigger);
    await point(inside(host, '[part="panel"]'), 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
    await click(trigger);
    await leave(inside(host, 'input'), document.body);
    expect(host.open).toBe(false);
  });

  it('hides and shows a column, and tells the page the hidden and the shown keys once', async () => {
    const { host, boxes } = await chooser({ open: true, hidden: ['cost'] });
    const changes = heard(host, 'cf-columns-change');
    expect(boxes().map((box) => box.checked)).toEqual([true, true, true, false]);
    await click(present(boxes()[1]));
    expect(hiddenOf(host)).toEqual(['cost', 'owner']);
    expect(changes).toEqual([{ hidden: ['cost', 'owner'], visible: ['name', 'region'] }]);
    await click(present(boxes()[3]));
    expect(changes).toEqual([
      { hidden: ['cost', 'owner'], visible: ['name', 'region'] },
      { hidden: ['owner'], visible: ['name', 'region', 'cost'] },
    ]);
  });

  it('keeps a locked column and the last shown column from being hidden', async () => {
    const { host, boxes } = await chooser({ open: true, hidden: ['owner', 'region'], columns: COLUMNS.slice(0, 3) });
    expect(boxes().map((box) => box.disabled)).toEqual([true, false, false]);
    expect(textsOf(host, '.cf-checkbox__hint')).toEqual(['Always shown']);
    const last = await chooser({
      open: true,
      columns: [
        { key: 'a', label: 'A' },
        { key: 'b', label: 'B' },
      ],
      hidden: ['b'],
    });
    expect(last.boxes().map((box) => box.disabled)).toEqual([true, false]);
  });

  it('says how many columns are shown in the language of the page', async () => {
    defineLanguage('es', spanish);
    const { host } = await chooser({ open: true, hidden: ['cost'], lang: 'es' });
    expect(textsOf(host, '[role="status"]')).toEqual(['3 de 4 columnas visibles']);
  });

  it('says how many columns are shown, and resets to the default only when it differs', async () => {
    const { host, boxes } = await chooser({ open: true, hidden: ['cost'], defaultHidden: ['region'] });
    const changes = heard(host, 'cf-columns-change');
    expect(textsOf(host, '[role="status"]')).toEqual(['3 of 4 columns shown']);
    await click(present(boxes()[1]));
    expect(textsOf(host, '[role="status"]')).toEqual(['2 of 4 columns shown']);
    const reset = inside<HTMLButtonElement>(host, '[part="reset"]');
    expect(reset.disabled).toBe(false);
    await click(reset);
    expect(hiddenOf(host)).toEqual(['region']);
    expect(changes.at(-1)).toEqual({ hidden: ['region'], visible: ['name', 'owner', 'cost'] });
    expect(reset.disabled).toBe(true);
  });

  it('shows only the icon with the label as its name, and has no columns without a list', async () => {
    const { host, trigger } = await chooser({ iconOnly: true, label: 'Choose columns', columns: undefined });
    expect([trigger.getAttribute('aria-label'), textsOf(host, '[part="trigger"]')]).toEqual(['Choose columns', ['']]);
    expect(textsOf(host, '[role="status"]')).toEqual(['0 of 0 columns shown']);
  });
});

describe('the side a column chooser opens on', () => {
  // A window 320 pixels wide and a panel of 250. The box of the button is what changes.
  it.each([
    { where: 'at the end edge, when the panel fits to its left', align: 'end', left: 200, end: true },
    { where: 'at the start edge, when an end edge would cut the panel off', align: 'end', left: 16, end: false },
    { where: 'at the start edge, when the panel fits to its right', align: 'start', left: 16, end: false },
    { where: 'at the end edge, when a start edge would cut the panel off', align: 'start', left: 200, end: true },
  ])('opens $where', async ({ align, left, end }) => {
    const { restore } = placeBoxes({ '.cf-column-chooser__panel': [0, 0, 250, 300], '.cf-button': [left, 100, 100, 32] }, 320);
    try {
      const { host, trigger } = await chooser({ align });
      await click(trigger);
      expect(host.shadowRoot?.querySelector('.cf-column-chooser--end') !== null).toBe(end);
    } finally {
      restore();
    }
  });
});

checkContract(import.meta.dirname, samples);
