// The settings of the page of every story: the switch between light and dark, and the code of a sample. The module preview.js of a built library loads the
// styles and the components of the library, and gives these settings to Storybook.
import { ComponentPage } from './docs-page.ts';
import type { BrandLooks } from './brand-look.ts';
import { pageWith } from './docs-theme.ts';
import { codeOf } from './show-sample.ts';

const THEMES = [
  { value: 'light', title: 'Light', icon: 'sun' },
  { value: 'dark', title: 'Dark', icon: 'moon' },
] as const;

/** The switch in the toolbar. An address can choose the theme too: `&globals=theme:dark`. */
export const globalTypes = {
  theme: { description: 'Light or dark theme', toolbar: { title: 'Theme', icon: 'sun', items: THEMES, dynamicTitle: true } },
};
export const initialGlobals = { theme: 'light' };

// The theme of the library is an attribute of the page.
function withTheme<Story>(story: () => Story, { globals }: { readonly globals: { readonly theme?: string } }): Story {
  document.documentElement.dataset['theme'] = globals.theme === 'dark' ? 'dark' : 'light';
  return story();
}
export const decorators = [withTheme];

/** The parameters of every story, with the look of the library on the pages of documentation. */
export const parametersOf = (looks: BrandLooks) => ({
  // The page color comes from the library.
  backgrounds: { disable: true },
  controls: { expanded: true },
  docs: { container: pageWith(looks), page: ComponentPage, source: { language: 'html', transform: codeOf } },
});
