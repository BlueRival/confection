import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './language-selector.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './language-selector.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { heard, inside, send } from '../../../../spec-support/user.ts';

describe('language-selector', () => {
  it('renders cf-language-selector with its defaults', async () => {
    const host = await mount('<cf-language-selector></cf-language-selector>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Francais' },
];
const root = document.documentElement;
const before = root.lang;

afterEach(() => {
  localStorage.clear();
  root.lang = before;
});

const start = async (settings: Record<string, SettingValue> = {}): Promise<SettingValue> =>
  Reflect.get(await mountElement('cf-language-selector', { languages: LANGUAGES, storageKey: 'my-language', ...settings }), 'value');

describe('how a person chooses a language', () => {
  it('sets the language of the page, keeps the choice under the key, and tells the page the code and the name', async () => {
    const host = await mountElement('cf-language-selector', { languages: LANGUAGES, storageKey: 'my-language' });
    const changes = heard(host, 'cf-language-change');
    const select = inside<HTMLSelectElement>(host, 'select');
    select.value = 'fr';
    await send(select, new Event('change', { bubbles: true }));
    expect([root.lang, localStorage.getItem('my-language'), changes]).toEqual(['fr', 'fr', [{ code: 'fr', label: 'Francais' }]]);
  });

  it('starts with the kept language, then with the language of the page, then with the first one', async () => {
    root.lang = 'de';
    expect(await start()).toBe('en');
    root.lang = 'fr';
    expect(await start()).toBe('fr');
    localStorage.setItem('my-language', 'de');
    expect(await start({ value: 'en' })).toBe('en');
    localStorage.setItem('my-language', 'en');
    expect([await start({ value: 'fr' }), root.lang]).toEqual(['en', 'en']);
  });

  it('keeps nothing when it has no key', async () => {
    const host = await mountElement('cf-language-selector', { languages: LANGUAGES });
    await send(inside(host, 'select'), new Event('change', { bubbles: true }));
    expect(localStorage).toHaveLength(0);
  });

  it('writes each language in its own language, so a screen reader pronounces it right', async () => {
    const host = await mountElement('cf-language-selector', { languages: LANGUAGES });
    expect(inside(host, 'option[value="fr"]').getAttribute('lang')).toBe('fr');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['storageKey', 'value'],
});
