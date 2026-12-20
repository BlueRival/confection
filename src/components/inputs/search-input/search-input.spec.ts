import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './search-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { click, enter, heard, inside, press } from '../../../../spec-support/user.ts';
import { samples } from './search-input.samples.ts';

interface SearchHost extends HTMLElement {
  value: string;
}

// A search field with this setting, its native input, and the clear button when there is one.
async function field(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: SearchHost; input: HTMLInputElement; clearButton: () => HTMLElement | null }> {
  const host = await mountElement<SearchHost>('cf-search-input', { label: 'Search', ...settings });
  return {
    host,
    input: inside<HTMLInputElement>(host, 'input'),
    clearButton: () => host.shadowRoot?.querySelector<HTMLElement>('[part="clear"]') ?? null,
  };
}

describe('search-input', () => {
  it('renders cf-search-input with its defaults', async () => {
    const host = await mount('<cf-search-input></cf-search-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('tells the page the text on each input, and keeps it as the form value', async () => {
    const { host, input } = await field();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(input, 'storefront');
    expect([host.value, internalsOf(host).value, inputs.length]).toEqual(['storefront', 'storefront', 1]);
    await enter(input, 'storefront-prod');
    expect([host.value, internalsOf(host).value, inputs.length]).toEqual(['storefront-prod', 'storefront-prod', 2]);
    input.dispatchEvent(new Event('change', { bubbles: true }));
    expect(changes).toHaveLength(1);
  });

  it('runs the search on Enter with the text, once, and not while an input method composes', async () => {
    const { host, input } = await field({ value: 'billing' });
    const searches = heard(host, 'cf-search');
    const enterKey = await press(input, 'Enter');
    expect(searches).toEqual([{ value: 'billing' }]);
    expect(enterKey.defaultPrevented).toBe(true);
    await press(input, 'Enter', { isComposing: true });
    await press(input, 'a');
    expect(searches).toHaveLength(1);
  });

  it('submits its form on Enter, unless the page cancels cf-search', async () => {
    const form = document.createElement('form');
    const submit = vi.fn((event: Event) => event.preventDefault());
    form.addEventListener('submit', submit);
    document.body.append(form);
    const { host, input } = await field({ value: 'billing' });
    form.append(host);
    await press(input, 'Enter');
    expect(submit).toHaveBeenCalledTimes(1);
    host.addEventListener('cf-search', (event) => event.preventDefault());
    await press(input, 'Enter');
    expect(submit).toHaveBeenCalledTimes(1);
    form.remove();
  });

  it('clears with Escape, tells the page, and puts the focus in the input', async () => {
    const { host, input } = await field({ value: 'billing' });
    const [clears, inputs] = [heard(host, 'cf-clear'), heard(host, 'input')];
    const escape = await press(input, 'Escape');
    expect([host.value, input.value, internalsOf(host).value, clears.length, inputs.length]).toEqual(['', '', '', 1, 1]);
    expect(escape.defaultPrevented).toBe(true);
    expect(host.shadowRoot?.activeElement).toBe(input);
    const second = await press(input, 'Escape');
    expect([clears.length, second.defaultPrevented]).toEqual([1, false]);
  });

  it('shows a clear button with its label only when there is text, and clears with it', async () => {
    const { host, input, clearButton } = await field({ clearLabel: 'Remove text' });
    expect(clearButton()).toBeNull();
    await enter(input, 'storefront');
    expect(clearButton()?.getAttribute('aria-label')).toBe('Remove text');
    const clears = heard(host, 'cf-clear');
    await click(clearButton() as HTMLElement);
    expect([host.value, clears.length, clearButton()]).toEqual(['', 1, null]);
    expect(host.shadowRoot?.activeElement).toBe(input);
  });

  it('shows no clear button when disabled, and marks the input as disabled and required', async () => {
    const { input, clearButton } = await field({ value: 'billing', disabled: true, required: true });
    expect([clearButton(), input.disabled, input.required]).toEqual([null, true, true]);
  });

  it('gives the input its size, placeholder, search type, and search key hint', async () => {
    const { input } = await field({ size: 'sm', placeholder: 'Project name', required: true });
    expect([input.classList.contains('cf-text-input--sm'), input.placeholder, input.type, input.getAttribute('enterkeyhint')]).toEqual([
      true,
      'Project name',
      'search',
      'search',
    ]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['clearLabel'],
});
