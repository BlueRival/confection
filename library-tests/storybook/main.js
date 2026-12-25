// The Storybook of an application that shows the components of its library, as the README says to write it. The library here is the one in dist.
export default {
  framework: '@storybook/web-components-vite',
  stories: [],
  addons: ['@storybook/addon-docs', 'confection/storybook'],
  core: { disableTelemetry: true },
};
