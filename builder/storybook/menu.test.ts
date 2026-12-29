// The menu follows the switch between light and dark with the look of the library, and leaves a theme that an application set.
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { create } from 'storybook/theming/create';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isOurs } from './brand-look.ts';
import { showMenu } from './menu.ts';

const LOOKS = { light: { base: 'light', appBg: '#eeeeee' }, dark: { base: 'dark', appBg: '#111111' } } as const;

// A mock of the part of Storybook that holds the settings of the menu and tells an addon what happens.
const mock = vi.hoisted(() => {
  const config: {
    theme?: { readonly appBg?: string };
    sidebar?: { readonly renderLabel: (item: { readonly type: string; readonly name: string }) => string };
  } = {};
  const heard = new Map<string, (sent: { readonly globals: { readonly theme?: string } }) => void>();
  const setOptions = vi.fn<(options: { readonly theme: { readonly appBg: string } }) => void>();
  return { config, heard, setOptions };
});
vi.mock('storybook/manager-api', () => ({
  addons: {
    getConfig: () => mock.config,
    setConfig: (more: object) => Object.assign(mock.config, more),
    register: (_: string, start: (api: object) => void) =>
      start({ on: (name: string, listener: () => void) => mock.heard.set(name, listener), setOptions: mock.setOptions }),
  },
}));

const start = (search = ''): Record<string, string> => {
  const dataset: Record<string, string> = {};
  vi.stubGlobal('location', { search });
  vi.stubGlobal('document', { documentElement: { dataset } });
  showMenu(LOOKS);
  return dataset;
};

beforeEach(() => {
  delete mock.config.theme;
  mock.setOptions.mockClear();
});

describe('the menu', () => {
  it('starts light, or in the theme that the address names', () => {
    expect(start()).toEqual({ menuTheme: 'light' });
    expect(mock.config.theme?.appBg).toBe('#eeeeee');
    expect(start('?path=/docs/a&globals=theme:dark')).toEqual({ menuTheme: 'dark' });
    expect(mock.config.theme?.appBg).toBe('#111111');
  });

  it.each([SET_GLOBALS, GLOBALS_UPDATED])('follows the switch: %s', (event) => {
    const dataset = start();
    mock.heard.get(event)?.({ globals: { theme: 'dark' } });
    expect(dataset).toEqual({ menuTheme: 'dark' });
    expect(mock.setOptions.mock.lastCall?.[0].theme.appBg).toBe('#111111');
  });

  it('keeps the theme of an application', () => {
    start();
    mock.config.theme = create({ base: 'light', appBg: '#abcdef' });
    expect(isOurs(mock.config.theme)).toBe(false);
    mock.heard.get(GLOBALS_UPDATED)?.({ globals: { theme: 'dark' } });
    expect(mock.setOptions).not.toHaveBeenCalled();
  });

  it('shows the title of a component without the tags that the search finds it by', () => {
    start();
    const label = mock.config.sidebar?.renderLabel;
    expect(label?.({ type: 'component', name: 'Data table: x-table x-table-row' })).toBe('Data table');
    expect(label?.({ type: 'story', name: 'Sorted: by date' })).toBe('Sorted: by date');
    expect(label?.({ type: 'group', name: 'Data display' })).toBe('Data display');
  });
});
