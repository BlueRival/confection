// What Storybook loads around the stories: the menu and the toolbar with the look of the library. They follow the switch between light and dark, as the
// samples do. A theme that an application sets itself, with addons.setConfig, stays.
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';
import { isOurs, themeOf } from './brand-look.ts';
import type { BrandLooks } from './brand-look.ts';

// The first page, the pages of the events and of all charts, and the pages of the tokens have nothing to change, so they have no panel under them.
const NOTHING_TO_CHANGE = /^(?:overview--overview|events--events|components-data-visualization-all-charts--all-charts|tokens-[a-z-]+--all)$/;
const IN_ADDRESS = /[?&]globals=[^&]*theme:(?<theme>light|dark)/u;

/** What Storybook sends when it starts, and each time a person uses the switch. */
interface Sent {
  readonly globals: { readonly theme?: string };
}

// The styles of the page of the menu read the theme from this attribute.
const mark = (theme: string | undefined): void => {
  document.documentElement.dataset['menuTheme'] = theme === 'dark' ? 'dark' : 'light';
};

/** One entry of the menu. */
interface Entry {
  readonly type: string;
  readonly name: string;
}

// The name of a component ends with its tags, for the search. The menu shows its title alone.
const labelOf = ({ type, name }: Entry): string => (type === 'component' ? (name.split(': ')[0] ?? name) : name);

export { themeOf };

/** Gives the menu the look of the library. */
export function showMenu(looks: BrandLooks): void {
  const first = IN_ADDRESS.exec(decodeURIComponent(location.search))?.groups?.['theme'];
  mark(first);
  addons.setConfig({
    theme: themeOf(looks, first),
    sidebar: { renderLabel: labelOf },
    layoutCustomisations: {
      showPanel: ({ storyId }: { readonly storyId?: string }, usual: boolean): boolean => usual && !NOTHING_TO_CHANGE.test(storyId ?? ''),
    },
  });
  addons.register('library-look', (api) => {
    const follow = ({ globals }: Sent): void => {
      if (isOurs(addons.getConfig().theme)) {
        mark(globals.theme);
        api.setOptions({ theme: themeOf(looks, globals.theme) });
      }
    };
    api.on(SET_GLOBALS, follow);
    api.on(GLOBALS_UPDATED, follow);
  });
}
