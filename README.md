# Confection

[![Tests](https://github.com/BlueRival/confection/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/BlueRival/confection/actions/workflows/tests.yml)
[![Security](https://github.com/BlueRival/confection/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/BlueRival/confection/actions/workflows/security.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/BlueRival/confection/badge)](https://scorecard.dev/viewer/?uri=github.com/BlueRival/confection)
[![npm](https://img.shields.io/npm/v/confection)](https://www.npmjs.com/package/confection)
[![Socket Badge](https://badge.socket.dev/npm/package/confection)](https://badge.socket.dev/npm/package/confection)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Web components for React, Vue, Angular and plain HTML, built to match any brand from one config.

Home page: https://bluerival.com/oss/confection

You describe a brand once: its colors, fonts, corners and line thickness. Confection builds a component library that fits it. No component needs
styling of its own.

## What a build contains

- About 350 components and layouts, from buttons and form fields to data tables, charts, email parts and slides.
- The same elements as custom elements for plain HTML, and as typed wrappers for React, Vue and Angular.
- Design tokens as CSS custom properties and as a JavaScript module, in a light and a dark theme.
- The web fonts and icons that the brand uses.
- `library.json`: a description of every element, for tools that generate documentation.

## Status

Confection is in pre-release. Every version before 1.0.0 is a beta, and a version that raises the second number, as in 0.2.0 to 0.3.0, may need a
change in your application; `CHANGELOG.md` says which. The `confection` versions on npm up to 0.1.1 are an earlier, unrelated tool.

## Use it with your brand

Node.js 22.18.0 or later is needed, on Linux or macOS.

Write a config. Every section is optional, and a section you leave out has a default. `type` names all three fonts when it is given.

```json
{
  "schema": 1,
  "prefix": "acme",
  "name": "Acme",
  "color": { "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] } },
  "type": { "display": { "family": "Source Serif 4" }, "text": { "family": "Work Sans" }, "mono": { "family": "JetBrains Mono" } },
  "shape": { "corners": 4, "lines": "fine" }
}
```

`prefix` is the start of every element name, 2 to 4 lower case letters, so `acme` gives `<acme-button>`. Without it the prefix is `cf`.

Install Confection, build the library from the config, and install the library into your application:

```sh
npm install --save-dev confection
npx confection build brand.json
npm install ./design-system
```

The library is written to the folder `design-system`. `--out` names another folder, and `--name` sets the package name of the library, which is otherwise
the name of the folder. Run the build again after each change to the config.

## Use the elements

Every framework needs the same four style files once, in the file where the application starts. The examples use the default prefix, `cf`.

```js
import 'design-system/fonts.css';
import 'design-system/tokens.css';
import 'design-system/elements.css';
import 'design-system/icons.css';
```

An application of the Angular CLI lists the same four under `styles` in `angular.json`, and does not import them.

React:

```jsx
import { CfButton } from 'design-system/react';

<CfButton variant="secondary" onClick={cancel}>
  Cancel
</CfButton>;
```

Vue:

```js
import { CfButton } from 'design-system/vue';
```

```html
<cf-button variant="secondary" @click="cancel">Cancel</cf-button>
```

Angular, with `CfButton` in the `imports` of the component that uses it:

```ts
import { CfButton } from 'design-system/angular';
```

```html
<cf-button variant="secondary" (click)="cancel()">Cancel</cf-button>
```

Plain HTML, with no bundler:

```html
<link rel="stylesheet" href="design-system/dist/fonts/fonts.css" />
<link rel="stylesheet" href="design-system/dist/components/tokens.css" />
<link rel="stylesheet" href="design-system/dist/components/elements.css" />
<link rel="stylesheet" href="design-system/dist/components/icons.css" />
<script type="module">
  import { defineAll } from './design-system/dist/components/define-all.js';
  defineAll();
</script>

<cf-button>Save</cf-button>
```

`trial-apps/` holds a small complete application for each of the four.

## Languages

Each element writes its words, dates, times and numbers in the language of the page: the `lang` of the element or of the nearest element above it
that has one. English is built in. The library also comes with Spanish, Mandarin Chinese, Hindi and Arabic. Add each one the application shows,
once, where the application starts:

```js
import { arabic, defineLanguage, spanish } from 'design-system';

defineLanguage('es', spanish);
defineLanguage('ar', arabic);
```

A page in Arabic also sets `dir="rtl"`.

The same call adds any other language, from a table of your own with the keys of the English texts. A key the table leaves out is shown in
English. It also changes texts of a language, or adds them for one region:

```js
defineLanguage('ja', { save: '保存', cancel: 'キャンセル' });
defineLanguage('en-GB', { zipCode: 'Postcode' });
```

A text that depends on a number gives words for each plural rule of the language, with `other` among them:
`{ one: '{count} file', other: '{count} files' }`. `textOf(element, key, values)` reads a text in the language of an element, for words of your
own that sit beside the elements.

## Work on Confection itself

`CONTRIBUTING.md` says how to build and test Confection and how to open a pull request. `RELEASING.md` says how a version gets to npm,
and `CHANGELOG.md` what changed in each.

Is the font of a brand not in the stock? This finds the closest one that is, and prints the setting for the config:

```sh
npm run -s match:font -- path/to/font.ttf
```

## License

MIT. The fonts in `builder/stock/fonts` are under the SIL Open Font License 1.1. Each has its license text beside it.
