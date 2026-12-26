// The Storybook of a demo library on the website, set up as the README says. It has two additions for a copy that is kept in git and served three
// times: few files, and names that stay the same from build to build, so a new build changes only the files whose content changed.
const CATEGORY = /\/design-system\/storybook\/stories\/(?:components\/)?(?<category>[^/]+)\//u;

// The file that a module goes into: one for each group of the menu, one for the library, and those of Storybook as it splits them.
const fileOf = (id) => {
  const category = CATEGORY.exec(id)?.groups?.category;
  if (category !== undefined) {
    return `stories-${category}`;
  }
  return id.includes('/design-system/') ? 'library' : null;
};

const OUTPUT = {
  codeSplitting: { includeDependenciesRecursively: false, groups: [{ name: fileOf }] },
  minifyInternalExports: false,
  entryFileNames: 'assets/[name].js',
  chunkFileNames: 'assets/[name].js',
  assetFileNames: 'assets/[name][extname]',
};

export default {
  framework: '@storybook/web-components-vite',
  stories: [],
  addons: ['@storybook/addon-docs', 'design-system/storybook'],
  core: { disableTelemetry: true },
  viteFinal: (config) => {
    const options = config.build?.rolldownOptions ?? {};
    return { ...config, build: { ...config.build, rolldownOptions: { ...options, output: { ...options.output, ...OUTPUT } } } };
  },
};
