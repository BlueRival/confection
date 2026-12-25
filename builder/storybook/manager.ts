// What Storybook loads around the stories. The first page and the pages of the tokens have nothing to change, so they have no panel under them.
import { addons } from 'storybook/manager-api';

const NOTHING_TO_CHANGE = /^(?:overview--overview|tokens-[a-z-]+--all)$/;

addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ storyId }: { readonly storyId?: string }, usual: boolean): boolean => usual && !NOTHING_TO_CHANGE.test(storyId ?? ''),
  },
});
