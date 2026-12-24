import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './theme-toggle.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { applyTheme, pageTheme } from '../../../shared/theme-toggle/theme-toggle.helpers.ts';
import { samples } from './theme-toggle.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { heard, inside, send } from '../../../../spec-support/user.ts';

describe('theme-toggle', () => {
  it('renders cf-theme-toggle with its defaults', async () => {
    const host = await mount('<cf-theme-toggle></cf-theme-toggle>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

const page = (): string | null => document.documentElement.getAttribute('data-theme');
const choose = (host: HTMLElement, value: string): Promise<Event> =>
  send(inside(host, `input[value="${value}"]`), new Event('change', { bubbles: true }));
const chosen = (host: HTMLElement): SettingValue => Reflect.get(host, 'value');

const refuse = (): never => {
  throw new Error('refused');
};

describe('how a person chooses a theme', () => {
  it('sets the theme of the page, keeps the choice, and tells the page the theme in effect', async () => {
    const host = await mountElement('cf-theme-toggle', { storageKey: 'my-theme' });
    const changes = heard(host, 'cf-theme-change');
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    await choose(host, 'light');
    expect([page(), localStorage.getItem('my-theme')]).toEqual(['light', 'light']);
    await choose(host, 'system');
    expect([page(), localStorage.getItem('my-theme')]).toEqual([null, 'system']);
    await choose(host, 'system');
    expect(changes).toEqual([
      { value: 'light', resolved: 'light' },
      { value: 'system', resolved: 'dark' },
    ]);
  });

  it('starts with the kept choice, then with the theme of the page, then with System', async () => {
    expect(chosen(await mountElement('cf-theme-toggle'))).toBe('system');
    document.documentElement.dataset.theme = 'dark';
    expect(chosen(await mountElement('cf-theme-toggle'))).toBe('dark');
    localStorage.setItem('cf-theme', 'light');
    const host = await mountElement('cf-theme-toggle', { value: 'dark' });
    expect([chosen(host), page(), inside<HTMLInputElement>(host, 'input[value="light"]').checked]).toEqual(['light', 'light', true]);
    localStorage.setItem('cf-theme', 'sepia');
    expect(chosen(await mountElement('cf-theme-toggle', { value: 'dark' }))).toBe('dark');
  });

  it('still sets the theme when the browser refuses the storage', async () => {
    vi.stubGlobal('localStorage', { getItem: refuse, setItem: refuse });
    try {
      const host = await mountElement('cf-theme-toggle');
      await choose(host, 'dark');
      expect([chosen(host), page()]).toEqual(['dark', 'dark']);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('the default theme of the library', () => {
  it('names the device as the theme of a page that is dark by default, and removes the name from a page that is light by default', () => {
    applyTheme('system', 'dark');
    expect([page(), pageTheme('dark')]).toEqual(['system', 'system']);
    applyTheme('system', 'light');
    expect([page(), pageTheme('light')]).toEqual([null, 'system']);
  });

  it('shows dark for a page that names no theme and is dark by default', () => {
    expect(pageTheme('dark')).toBe('dark');
    applyTheme('light', 'dark');
    expect(pageTheme('dark')).toBe('light');
  });
});

checkContract(import.meta.dirname, samples);
