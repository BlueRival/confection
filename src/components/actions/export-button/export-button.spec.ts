import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './export-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './export-button.samples.ts';

describe('export-button', () => {
  it('renders cf-export-button with its defaults', async () => {
    const host = await mount('<cf-export-button></cf-export-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names every format by what the file is, never by a product', async () => {
    const host = await mount('<cf-export-button open></cf-export-button>');
    const names = [...(host.shadowRoot?.querySelectorAll('[role="menuitem"]') ?? [])].map((one) => one.textContent?.trim());
    expect(names).toEqual(['CSV (.csv)', 'Spreadsheet (.xlsx)', 'PDF (.pdf)']);
  });
});

interface ExportHost extends HTMLElement {
  open: boolean;
}

const exporter = (settings: Record<string, SettingValue> = {}): Promise<ExportHost> => mountElement<ExportHost>('cf-export-button', settings);

describe('what an export button does differently from a split button', () => {
  it('asks for the chosen format once, and sends cf-export in place of cf-select, when it has several formats', async () => {
    const host = await exporter({ formats: ['csv', { value: 'json', label: 'JSON lines' }, 'xls', { value: 'pdf' }] });
    const [asked, selected, clicks] = [heard(host, 'cf-export'), heard(host, 'cf-select'), heard(host, 'click')];
    const trigger = inside(host, '[part="trigger"]');
    expect([trigger.getAttribute('aria-haspopup'), trigger.getAttribute('aria-expanded'), textsOf(host, '[part="trigger"] span')]).toEqual([
      'menu',
      'false',
      ['Export'],
    ]);
    expect(textsOf(host, '[role="menuitem"]')).toEqual(['CSV (.csv)', 'JSON lines', 'XLS', 'PDF (.pdf)']);
    await press(trigger, 'ArrowUp');
    expect([host.open, host.shadowRoot?.activeElement?.textContent]).toEqual([true, 'PDF (.pdf)']);
    await click(present(allInside(host, '[role="menuitem"]')[1]));
    expect([asked, selected, clicks, host.open]).toEqual([[{ format: 'json' }], [], [], false]);
  });

  it('exports at once and has no menu with one format, and names the format on the button', async () => {
    const host = await exporter({ formats: ['xlsx'] });
    const asked = heard(host, 'cf-export');
    const trigger = inside(host, '[part="trigger"]');
    expect([textsOf(host, '[part="trigger"] span'), allInside(host, '[role="menu"]'), trigger.hasAttribute('aria-haspopup')]).toEqual([
      ['Export Spreadsheet'],
      [],
      false,
    ]);
    await press(trigger, 'ArrowDown');
    expect([host.open, asked]).toEqual([false, []]);
    await click(trigger);
    expect([asked, host.open]).toEqual([[{ format: 'xlsx' }], false]);
  });

  it('asks for nothing from a button that is disabled or loading, and says that it is preparing the file', async () => {
    const host = await exporter({ formats: ['csv'] });
    const asked = heard(host, 'cf-export');
    const trigger = inside(host, '[part="trigger"]');
    expect(document.querySelector('cf-live-region-announcer')).toBeNull();
    Reflect.set(host, 'loading', true);
    await rendered();
    await click(trigger);
    expect([asked, trigger.getAttribute('aria-busy'), trigger.getAttribute('aria-disabled'), textsOf(host, '.cf-visually-hidden-text')]).toEqual([
      [],
      'true',
      'true',
      ['Preparing export'],
    ]);
    expect(document.querySelector('cf-live-region-announcer')).not.toBeNull();
    Reflect.set(host, 'loading', false);
    Reflect.set(host, 'disabled', true);
    await rendered();
    await click(trigger);
    expect(asked).toEqual([]);
  });

  it('closes an open menu when loading starts, and shows the formats by default when none are given', async () => {
    const host = await exporter({ open: true, formats: undefined });
    expect(textsOf(host, '[role="menuitem"]')).toHaveLength(3);
    Reflect.set(host, 'loading', true);
    await rendered();
    await rendered();
    expect(host.open).toBe(false);
  });
});

describe('the trigger of an export button with several formats', () => {
  it('opens the menu of formats when it is clicked, and exports nothing yet', async () => {
    const host = await exporter({ formats: ['csv', 'pdf'] });
    const asked = heard(host, 'cf-export');
    await click(inside(host, '[part="trigger"]'));
    expect([host.open, asked]).toEqual([true, []]);
  });
});

checkContract(import.meta.dirname, samples);
