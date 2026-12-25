// The frame of a demo library on the website: the name of the brand at the top of the menu, and one choice of light or dark for the page around the
// demo, the menu and the components. site/public/theme.js holds the button of the page and uses the same key.
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
import { BRAND } from './brand.js';

const KEY = 'confection-demo-theme';

const lookOf = (theme) => create({ base: theme === 'dark' ? 'dark' : 'light', brandTitle: BRAND, brandTarget: '_self' });

const stored = () => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};

const store = (theme) => {
  try {
    sessionStorage.setItem(KEY, theme);
  } catch {
    // The choice still holds for the page that is open.
  }
};

const computer = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const first = /[?&]globals=[^&]*theme:(?<theme>light|dark)/u.exec(decodeURIComponent(location.search))?.groups?.theme ?? stored() ?? computer();

addons.setConfig({ theme: lookOf(first) });

addons.register('demo-theme', (api) => {
  api.once(SET_GLOBALS, () => api.updateGlobals({ theme: first }));
  api.on(GLOBALS_UPDATED, ({ globals }) => {
    if (globals.theme !== stored()) {
      store(globals.theme);
    }
    api.setOptions({ theme: lookOf(globals.theme) });
  });
  addEventListener('storage', ({ key, newValue }) => {
    if (key === KEY && newValue !== null) {
      api.updateGlobals({ theme: newValue });
    }
  });
});
