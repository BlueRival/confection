# confection

<img src="https://bluerival.com/oss/confection/_assets/_mascot/icon_center_300.png" alt="The confection peacock" width="180" align="right">

[![Release](https://github.com/BlueRival/confection/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/BlueRival/confection/actions/workflows/release.yml)
[![codecov](https://codecov.io/gh/BlueRival/confection/branch/main/graph/badge.svg)](https://codecov.io/gh/BlueRival/confection)
[![Quality Gate Status](https://sonarqube.us/api/project_badges/measure?project=BlueRival_confection&metric=alert_status)](https://sonarqube.us/summary/new_code?id=BlueRival_confection)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/BlueRival/confection/badge)](https://scorecard.dev/viewer/?uri=github.com/BlueRival/confection)
[![Socket Badge](https://badge.socket.dev/npm/package/confection)](https://badge.socket.dev/npm/package/confection)

**Web components for React, Vue, Angular, Astro, Ember, SolidJS and plain HTML, built to match any brand from one config.**

[Documentation and examples](https://bluerival.com/oss/confection) · [Change log](https://github.com/BlueRival/confection/blob/main/CHANGELOG.md)

confection is a command line tool that builds a component library in your brand: ready-made buttons, form fields, tables, charts and other
parts that developers put together to make web apps, sites and emails. You describe the brand once, with its colors, fonts, corners and line
thickness, and every part follows it.

- **Over 150 elements:** buttons and form fields up to data tables, charts, emails and slides.
- **Seven targets:** custom elements for plain HTML, typed wrappers for React, Vue and Angular, components for Ember and SolidJS, and components for Astro that
  render on the server.
- **Light and dark:** every other color is worked out from the brand colors, for a light and a dark theme.
- **Five languages built in:** English, Spanish, Mandarin Chinese, Hindi and Arabic, and any other one you add.
- **Tested in three engines:** Chromium, Firefox and WebKit.

<br clear="right">

## Install

```sh
npm install --save-dev confection
```

confection runs on Node.js 22.18.0 and newer, on Linux and macOS.

## Quick start

Download your settings from the [brand builder](https://bluerival.com/oss/confection/brand-builder) as `brand.json`, or write the file by hand:

```json
{
  "schema": 1,
  "prefix": "acme",
  "color": { "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] } },
  "type": { "headings": { "family": "Source Serif 4" }, "body": { "family": "Work Sans" }, "plain": { "family": "JetBrains Mono" } },
  "shape": { "corners": 4, "lines": "fine" }
}
```

Build the library and install it into your application:

```sh
npx confection build brand.json # writes the library to the folder design-system
npm install ./design-system      # your application can now import design-system
```

Use an element, here in React:

```jsx
import 'design-system/styles.css';
import { AcmeButton } from 'design-system/react';

<AcmeButton variant="secondary" onClick={cancel}>
  Cancel
</AcmeButton>; // a button in the colors, fonts, corners and lines of brand.json
```

## Command and functions

| Command or function                                   | What it does                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------- |
| [`confection build`](#confection-build)               | Builds the library from the config of a brand.                         |
| [The component browser](#the-component-browser)       | Shows every component, token and icon of your library in Storybook.    |
| [`loadConfection`](#loadconfection)                   | Registers every element of the library, for pages without a framework. |
| [`showToast`](#showtoast)                             | Shows a short message that closes by itself.                           |
| [`confirmDialog`](#confirmdialog)                     | Asks the user to confirm an action, and resolves to the answer.        |
| [`announce`](#announce)                               | Has a screen reader say a message.                                     |
| [`defineCallout`](#definecallout)                     | Gives a kind of message of your own a name, a color, an icon, a title. |
| [`defineLanguage` and the languages](#definelanguage) | Adds a language, or changes texts of one.                              |
| [`textOf` and `languageOf`](#textof-and-languageof)   | Reads a text in the language of an element, and that language.         |
| [`formatsOf`](#formatsof)                             | Tells how dates, times and numbers are written at an element.          |
| [`setTheme` and `readTheme`](#settheme-and-readtheme) | Sets the theme of the page and keeps the choice, and reads the choice. |
| [`h`](#h)                                             | Makes markup, for a table that draws its own cells.                    |

The elements themselves are listed, with examples, in the [documentation](https://bluerival.com/oss/confection).

## Usage

Every framework needs the one style file, once, in the file where the application starts:

```js
import 'design-system/styles.css';
```

An application of the Angular CLI lists it under `styles` in `angular.json`, and does not import it.

The elements come from the entry of each framework. The examples here use the default prefix, `cf`.

```jsx
import { CfButton } from 'design-system/react';
```

```js
import { CfButton } from 'design-system/vue';
```

```ts
import { CfButton } from 'design-system/angular';
```

```js
import { CfButton } from 'design-system/astro/components';
```

```js
import { CfButton } from 'design-system/ember';
```

```jsx
import { CfButton } from 'design-system/solid';
```

Vue and Angular write the elements by their tag, as in `<cf-button>`. Angular lists `CfButton` in the `imports` of the component that uses it.

Astro also needs the integration in `astro.config.mjs`. It draws the components on the server, so a page shows them before any script runs, and also with
JavaScript off. Set a setting that takes a function, and listen to events, in a `<script>` of the page.

```js
import { defineConfig } from 'astro/config';
import confection from 'design-system/astro';

export default defineConfig({ integrations: [confection()] });
```

Every component tells the page what a person does with it through events, such as `cf-click` and `cf-change`. An event ends at the outermost component,
so listen on a component and not on an element around it. `event.target` is the component that sent the event, and `event.source` is the smallest
component that the person used. The page Events of the component library lists every event.

```js
document.querySelector('cf-text-input').addEventListener('cf-change', (event) => save(event.detail.value));
```

In Ember, pass settings as arguments that start with `@`. Pass event handlers as arguments or use `on`. Use the `slot` attribute to fill a named slot.
Build the application with Embroider and Vite.

```hbs
<CfModalDialog @heading='Delete all alerts?' @open={{alert.asking}} @onCfClose={{close}}>
  <CfButton slot='footer' @variant='warning' {{on 'click' remove}}>Delete alerts</CfButton>
</CfModalDialog>
```

The functions come from the main entry, with `import` only:

```js
import { confirmDialog, defineLanguage, showToast } from 'design-system';
```

The types are exported too: `ToastOptions`, `ConfirmationOptions`, `Politeness`, `ThemeChoice`, `Text`, `Texts`, `TextValues`, `TextKey`, `Formats` and the types of
the columns of a data table.

The folder `trial-apps` in the repository holds a small complete application for each framework.

### confection build

```sh
npx confection build brand.json --out design-system --name design-system
```

Builds the library from the config of a brand and writes it, as a package, to a folder. `--out` names the folder, `design-system` when it is
left out. `--name` sets the package name of the library, the name of the folder when it is left out. Run it again after each change to the
config.

Every section of the config is optional, and a section you leave out has a default. `type` names all three fonts when it is given. `prefix`
is the start of every element name, 2 to 4 lower case letters, so `acme` gives `<acme-button>`. Without it the prefix is `cf`.

[The config](https://github.com/BlueRival/confection/blob/main/CONFIG.md) lists every setting, its values, its default and what it does. After
a build, the command lists what it worked out from the config, and each setting that has no effect.

A config that does not fit the schema stops the build with a message that names each wrong setting.

Put components of your own, such as a contact form, into the library too. Each is a folder with its settings, its events and a template made
of confection elements, and the setting `components` names where the folders are. The build makes one element of it for every framework.
[Components of your own](https://github.com/BlueRival/confection/blob/main/CUSTOM-COMPONENTS.md) describes the files.

A brand whose own font is not in the stock uses the closest one that is. In a clone of the repository, this finds it and prints the setting
for the config:

```sh
npm run -s match:font -- path/to/font.ttf
```

### The component browser

A built library opens in [Storybook](https://storybook.js.org), where developers and designers find a component, read when to use it, and
change its settings, data and HTML in the page. The components, the menu around them and the icon of the browser tab show your brand, in light and
dark. To use your own menu theme or icon, set them in Storybook as usual.

```sh
npm install --save-dev storybook @storybook/web-components-vite @storybook/addon-docs
```

```js
// .storybook/main.js
export default {
  framework: '@storybook/web-components-vite',
  stories: [],
  addons: ['@storybook/addon-docs', 'design-system/storybook'],
};
```

`npx storybook dev` opens it, and `npx storybook build` writes it as a static website. Your own stories go in `stories`, beside those of the
library.

### loadConfection()

```html
<link rel="stylesheet" href="design-system/styles.css" />
<script type="module">
  import { loadConfection } from './design-system/html/confection.js';
  loadConfection();
</script>

<cf-button>Save</cf-button>
```

Registers every element of the library, for a page with no bundler and no framework. An element that is registered already is left as it is.
A bundler imports it from `design-system/confection`.

### showToast()

```js
const toast = showToast({ message: 'Saved', variant: 'success' });
showToast({ message: 'Deleted', actionLabel: 'Undo', onAction: undo, duration: 10000 });
```

Shows a toast and returns its element. `variant` is `info` (the default), `success`, `warning` or `error`. `duration` is in milliseconds, 6000
when it is left out; 0 keeps the toast until the user closes it. An error toast never closes by itself. `onAction` runs when the user presses
the action button. Toasts shown before the page is ready wait, and arrive in the order they were shown.

### confirmDialog()

```js
const confirmed = await confirmDialog({
  heading: 'Delete the project?',
  message: 'This cannot be undone.',
  confirmLabel: 'Delete',
  variant: 'warning',
  requireText: 'storefront',
});
// true when the user confirmed, false when they cancelled or closed the dialog
```

Opens a confirmation dialog and resolves when it closes. It never rejects. `requireText` makes the user type that text before the confirm
button works. The labels are in the language of the page when they are left out.

### announce()

```js
announce('3 results');
announce('The connection was lost', { politeness: 'assertive' });
```

Has a screen reader say a message, without changing what the page shows. `politeness` is `polite` (the default), which waits for the screen
reader to finish, or `assertive`, which interrupts it. An empty message is ignored.

### defineCallout()

```js
import { defineCallout } from 'design-system';

defineCallout('tip', { color: 7, icon: 'lightbulb', heading: 'Tip' });
```

```html
<cf-callout variant="tip">Press Ctrl and K to search from any page.</cf-callout>
```

Defines a type of callout once, where the application starts. Every callout with that name as its `variant` then has its color, icon and title.
Each value is optional:

| Value     | What it is                                                                                                           |
| --------- | -------------------------------------------------------------------------------------------------------------------- |
| `color`   | `info`, `success`, `warning`, `error`, `neutral`, `brand`, or a color of the chart palette from 1 to 8.              |
| `icon`    | The name of an icon of the library.                                                                                  |
| `heading` | The title, as words, or as the key of a text of [`defineLanguage`](#definelanguage) for a site in several languages. |
| `strong`  | `true` fills the callout with its color.                                                                             |

The same call changes a type of the library, such as `defineCallout('warning', { icon: 'flag' })`. What it leaves out stays as it was. It throws a
`TypeError` when the name has other characters than small letters, digits and hyphens, or when the color is not in the table.

### defineLanguage()

```js
import { arabic, defineLanguage, spanish } from 'design-system';

defineLanguage('es', spanish);
defineLanguage('ar', arabic);
defineLanguage('ja', { save: '保存', cancel: 'キャンセル' });
defineLanguage('en-GB', { chooseColor: 'Choose colour' });
```

Each element writes its words, dates, times and numbers in the language of the page: the `lang` of the element or of the nearest element
above it that has one. English is built in. `spanish`, `chinese`, `hindi` and `arabic` come with the library; add each one the application
shows, once, where it starts. A page in Arabic also sets `dir="rtl"`.

The same call adds any other language, from a table with the keys of the English texts, and changes texts of a language or adds them for one
region. A key the table leaves out is shown in English. Each element on the page is drawn again in the new texts. A text that depends on a
number gives words for each plural rule of the language, with `other` among them:

```js
defineLanguage('en', { files: { one: '{count} file', other: '{count} files' } });
```

It throws a `TypeError` when the code is not a language code, or when a text is neither words nor words for each plural rule with `other`.

### textOf() and languageOf()

```js
textOf(element, 'save'); // 'Guardar' when the element is in a page with lang="es"
textOf('en', 'files', { count: 3 }); // '3 files', after the defineLanguage call above
languageOf(element); // 'es'
```

`textOf` reads a text by its key, from an element or a language code, for words of your own that sit beside the elements. With no language
that has the key, the text is the key itself. `languageOf` gives the language of an element in its standard form, English when no element
above it has a `lang`.

### formatsOf()

```js
formatsOf(element).units; // 'metric', in a library whose brand file has the preset uk
```

Gives the formats of dates, times and numbers at an element: those of the brand file, with what `data-formats` on the page sets over them. A value
nobody set is not there. The elements follow the formats by themselves. Use it for your own content, such as whether to show kilometers or
miles. [The config](https://github.com/BlueRival/confection/blob/main/CONFIG.md#formats) lists the values.

### setTheme() and readTheme()

```js
setTheme(readTheme()); // when a page loads: the choice of an earlier visit applies
group.value = readTheme();
group.addEventListener('change', () => setTheme(group.value));
```

`setTheme` sets the theme of the page, `light`, `dark` or `system` (that of the device), and keeps the choice in the browser. It then sends
`cf-theme-change` on the document: `detail.value` is the choice and `detail.resolved` is `light` or `dark`, the theme in effect. `readTheme`
gives the kept choice, or else the theme the page shows, and changes nothing. Both take the key of the browser storage as their last value;
it is `cf-theme` when left out. Any control can call them: the example "Theme choice" of the component browser is a button group.

### h()

```js
import { h } from 'design-system';
```

Makes markup, for a data table whose columns draw their own cells. It is the function of the Stencil compiler, and the documentation of the
data table shows how a column uses it.

## Versions and Support

| Version | Branch                                                    | What it gets                |
| ------- | --------------------------------------------------------- | --------------------------- |
| 0.x     | [main](https://github.com/BlueRival/confection/tree/main) | New features and every fix. |

confection is in pre-release. Every version before 1.0.0 is a beta, and a version that raises the second number, as in 0.2.0 to 0.3.0, may
need a change in your application; the change log says which. The `confection` versions on npm up to 0.1.1 are an earlier, unrelated tool.

## Contribute

[CONTRIBUTING.md](https://github.com/BlueRival/confection/blob/main/CONTRIBUTING.md) says how to build and test confection and how to open a
pull request, and [RELEASING.md](https://github.com/BlueRival/confection/blob/main/RELEASING.md) how a version gets to npm.

## Security

[SECURITY.md](https://github.com/BlueRival/confection/blob/main/SECURITY.md) says how to report a vulnerability privately.

## License

Apache License 2.0. If you need a different license, write to oss@bluerival.com and we will discuss the details.

The text is in [LICENSE](https://github.com/BlueRival/confection/blob/main/LICENSE), and the copyright in
[NOTICE](https://github.com/BlueRival/confection/blob/main/NOTICE). Every version up to 0.34.1 keeps the MIT license it was released under. The
fonts in `builder/stock/fonts` are under the SIL Open Font License 1.1, each with its license text beside it.
