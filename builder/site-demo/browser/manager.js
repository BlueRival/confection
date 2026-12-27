// The frame of a demo library on the website: one choice of light or dark for the page around the demo, the menu and the components.
// site/public/theme.js holds the button of the page and uses the same key.
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { LOOKS } from '../design-system/storybook/looks.js';
import { themeOf } from '../design-system/storybook/menu.js';

const KEY = 'confection-demo-theme';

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

// The menu starts in the theme of the page around it.
addons.setConfig({ theme: themeOf(LOOKS, first) });

addons.register('demo-theme', (api) => {
  api.once(SET_GLOBALS, () => api.updateGlobals({ theme: first }));
  api.on(GLOBALS_UPDATED, ({ globals }) => {
    if (globals.theme !== stored()) {
      store(globals.theme);
    }
  });
  addEventListener('storage', ({ key, newValue }) => {
    if (key === KEY && newValue !== null) {
      api.updateGlobals({ theme: newValue });
    }
  });
});
