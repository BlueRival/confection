// The frame of a demo library on the website: one choice of light or dark for the page around the demo, the menu and the components. The page holds the
// library in every brand and shows one. The others wait behind it and follow it to each component.
// site/public/theme.js holds the button of the page and uses the same key.
import { CURRENT_STORY_WAS_SET, GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { LOOKS } from '../design-system/storybook/looks.js';
import { themeOf } from '../design-system/storybook/menu.js';

const KEY = 'confection-demo-theme';
const PLACE = 'confection-demo-library-place';
// The time between two tries to reach the component of the others, in milliseconds.
const RETRY = 250;

const stored = (key) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

// A library that waits only follows: it could be slower than the visitor, and would take the open one back to a place it has left.
const isWaiting = () => frameElement?.classList.contains('confection-waiting') === true;
const store = (key, value) => {
  if (isWaiting() || stored(key) === value) {
    return;
  }
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // The choice still holds for the page that is open.
  }
};

// Dark is on until the visitor turns it off, as on the page around the demo.
const first = /[?&]globals=[^&]*theme:(?<theme>light|dark)/u.exec(decodeURIComponent(location.search))?.groups?.theme ?? stored(KEY) ?? 'dark';

// The menu starts in the theme of the page around it.
addons.setConfig({ theme: themeOf(LOOKS, first) });

addons.register('demo-theme', (api) => {
  api.once(SET_GLOBALS, () => api.updateGlobals({ theme: first }));
  api.on(GLOBALS_UPDATED, ({ globals }) => store(KEY, globals.theme));
  // It starts at the component that is open in the others, unless its address names one.
  let isStarted = new URLSearchParams(location.search).has('path');
  let next;
  const isAt = (place) => api.getUrlState().storyId === place;
  // Storybook writes its own address while it starts, and can undo a move that was made in that moment. So a move is made again until it holds.
  const follow = () => {
    clearTimeout(next);
    const place = stored(PLACE);
    if (place !== null && !isAt(place) && (isWaiting() || !isStarted)) {
      api.selectStory(place);
      next = setTimeout(follow, RETRY);
    } else {
      isStarted = true;
    }
  };
  api.on(CURRENT_STORY_WAS_SET, ({ storyId }) => {
    if (isStarted) {
      store(PLACE, storyId);
    }
    follow();
  });
  addEventListener('storage', ({ key, newValue }) => {
    if (key === KEY && newValue !== null) {
      api.updateGlobals({ theme: newValue });
    }
    if (key === PLACE) {
      // One that waits has a move to make, and finishes it even when the visitor chooses it before it is there.
      isStarted = !isWaiting();
      follow();
    }
  });
});
