// What Storybook reads when it starts with a built library as an addon: where the stories of the library are. The order here is the order of the menu.
import path from 'node:path';

const STORIES = path.join(import.meta.dirname, 'stories');

/** The files of stories: those of the application, then those of the library. */
export const stories = (existing: readonly string[] = []): readonly string[] => [
  ...existing,
  ...['start', 'events', 'tokens', 'components/**', 'examples/**'].map((folder) =>
    path.posix.join(STORIES.replaceAll('\\', '/'), folder, '*.stories.js'),
  ),
];

/** A folder of files that Storybook serves, and the address it serves them under. */
export interface ServedFolder {
  readonly from: string;
  readonly to: string;
}

/** The files that Storybook serves: those of the application, then the small maps that the samples of the map load. */
export const staticDirs = (existing: readonly (string | ServedFolder)[] = []): readonly (string | ServedFolder)[] => [
  ...existing,
  { from: path.join(import.meta.dirname, 'sample-maps'), to: '/sample-maps' },
];

// The icon that Storybook shows when an application has none of its own.
const USUAL_ICON = '/storybook/assets/browser/favicon.svg';

/** The icon of the tab: that of the application, or else that of the library. */
export const favicon = (existing?: string): string =>
  existing === undefined || existing.replaceAll('\\', '/').endsWith(USUAL_ICON) ? path.join(import.meta.dirname, 'favicon.svg') : existing;
