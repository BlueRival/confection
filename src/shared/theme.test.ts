// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, pageTheme, readTheme, setTheme } from './theme.ts';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

const page = (): string | null => document.documentElement.getAttribute('data-theme');

const refuse = (): never => {
  throw new Error('refused');
};

// What the page hears of the next change of the theme: the choice and the theme in effect.
const heard = (): string[] => {
  const details: string[] = [];
  const hear = (event: Event): void => {
    if (event instanceof CustomEvent) {
      details.push(JSON.stringify(event.detail));
    }
  };
  document.addEventListener('cf-theme-change', hear, { once: true });
  return details;
};

describe('setting the theme', () => {
  it('sets the theme of the page, keeps the choice, and tells the page the theme in effect', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    const first = heard();
    setTheme('light', 'my-theme');
    expect([page(), localStorage.getItem('my-theme'), first]).toEqual(['light', 'light', ['{"value":"light","resolved":"light"}']]);
    const second = heard();
    setTheme('system', 'my-theme');
    expect([page(), localStorage.getItem('my-theme'), second]).toEqual([null, 'system', ['{"value":"system","resolved":"dark"}']]);
  });

  it('keeps the choice under the key cf-theme when the page names no key', () => {
    setTheme('dark');
    expect([page(), localStorage.getItem('cf-theme')]).toEqual(['dark', 'dark']);
  });

  it('still sets the theme when the browser refuses the storage', () => {
    vi.stubGlobal('localStorage', { getItem: refuse, setItem: refuse });
    setTheme('dark');
    expect([page(), readTheme()]).toEqual(['dark', 'dark']);
  });
});

describe('reading the theme', () => {
  it('gives the kept choice, then the theme of the page, then System', () => {
    expect(readTheme()).toBe('system');
    document.documentElement.dataset.theme = 'dark';
    expect(readTheme()).toBe('dark');
    localStorage.setItem('cf-theme', 'light');
    expect([readTheme(), readTheme('other-key')]).toEqual(['light', 'dark']);
    localStorage.setItem('cf-theme', 'sepia');
    expect(readTheme()).toBe('dark');
  });

  it('changes nothing on the page', () => {
    localStorage.setItem('cf-theme', 'dark');
    expect([readTheme(), page()]).toEqual(['dark', null]);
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
