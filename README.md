# Confection

Web components for React, Vue, Angular and plain HTML, built to match any brand from one config.

Home page: https://bluerival.com/confection

You describe a brand once: its colors, fonts, corners and line thickness. Confection builds a component library that fits it. No component needs
styling of its own.

## What a build contains

- About 350 components and layouts, from buttons and form fields to data tables, charts, email parts and slides.
- The same elements as custom elements for plain HTML, and as typed wrappers for React, Vue and Angular.
- Design tokens as CSS custom properties and as a JavaScript module, in a light and a dark theme.
- The web fonts and icons that the brand uses.
- `library.json`: a description of every element, for tools that generate documentation.

## Status

Confection is not published in this form yet. The `confection` versions on npm up to 0.1.1 are an earlier, unrelated tool.

## Build it

Node 26 or later is needed.

```sh
npm ci
npm run install:angular-tools
npm run build:all
```

The library is written to `dist/`.

## Use it with your brand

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

Build with the config:

```sh
node builder/build.ts brand.json
npm run build:compile
```

Is the font of your brand not in the stock? This finds the closest one that is, and prints the setting for the config:

```sh
npm run -s match:font -- path/to/font.ttf
```

## Use the elements

```html
<link rel="stylesheet" href="dist/fonts/fonts.css">
<link rel="stylesheet" href="dist/components/tokens.css">
<link rel="stylesheet" href="dist/components/elements.css">
<link rel="stylesheet" href="dist/components/icons.css">
<script type="module">
  import { defineAll } from './dist/components/define-all.js';
  defineAll();
</script>

<cf-button>Save</cf-button>
```

## Test

```sh
npm test
```

## License

MIT. The fonts in `builder/stock/fonts` are under the SIL Open Font License 1.1. Each has its license text beside it.
