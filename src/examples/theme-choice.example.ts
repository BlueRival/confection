import type { Example } from '../../spec-support/sample.ts';

const SCRIPT = [
  "import { readTheme, setTheme } from 'design-system';",
  "const group = document.querySelector('#theme');",
  'group.value = readTheme();',
  "group.addEventListener('change', () => setTheme(group.value));",
].join(' ');

export const example: Example = {
  title: 'Theme choice',
  group: 'Actions',
  description: `A control that sets the theme of the page: light, dark, or that of the device. It is a \`button-group\` that keeps one choice, with a text above it. Two functions of the library do the work. \`setTheme\` sets the theme and keeps the choice in the browser, and \`readTheme\` gives the kept choice. The script of the page: \`${SCRIPT}\`. Call \`setTheme(readTheme())\` when a page loads, so the kept choice applies on every page.`,
  samples: [
    {
      name: 'With a text above',
      html: `<div class="cf-stack cf-stack--tight">
  <span class="cf-label-text">Theme</span>
  <cf-button-group id="theme" label="Theme" selection="single" value="system">
    <cf-button value="light" icon-start="sun">Light</cf-button>
    <cf-button value="dark" icon-start="moon">Dark</cf-button>
    <cf-button value="system" icon-start="monitor">System</cf-button>
  </cf-button-group>
</div>`,
    },
    {
      name: 'Only the icons, small, for a header',
      html: `<cf-button-group label="Theme" selection="single" value="light">
  <cf-button value="light" show="icon" size="sm" icon-start="sun" label="Light"></cf-button>
  <cf-button value="dark" show="icon" size="sm" icon-start="moon" label="Dark"></cf-button>
  <cf-button value="system" show="icon" size="sm" icon-start="monitor" label="Device"></cf-button>
</cf-button-group>`,
    },
  ],
};
