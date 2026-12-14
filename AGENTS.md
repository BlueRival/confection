# Rules of Confection

Confection is an open source web component library and the builder that makes it from one config. It is published on npm as `confection`. Its home page
is https://bluerival.com/oss/confection.

## Core rule: any brand, through the global config alone

The library achieves compatibility with as many valid, polished corporate brands as possible through four controls in one config:

1. Font: the typefaces of headings, text and code.
2. Color: the brand colors, from which every other color is derived.
3. Corners: from square to fully round.
4. Lines: the thickness of borders, rules and strokes.

- No company styles a component to make it fit its brand. A component that fits a brand only after its own styling is a defect of the component.
- A component takes its font, colors, corners and lines from tokens. It never holds such a value itself.
- A brand whose own font is not in the stock (`builder/stock/fonts`) uses the closest one that is. `npm run -s match:font -- <font file>` finds it and
  prints the setting for the config. Every font file of the stock has been checked in all components; a font from outside has not.
- Ease of use wins over a striking look every time, on every component and layout, marketing pages and slides included. A striking look of our own
  would keep the library from matching the brands it is for.
- Two brands may differ as much as any two legitimate companies.

## Who it is for

- The library is open source. People outside this project depend on it.
- Names of tags, settings, slots, events, tokens and config keys are stable. A change that breaks a user of the library comes with an upgrade note.
- Defaults suit the public. What staff tools need, such as compact tables, is a setting.
- Nothing in this repository names a company, an account, a host or a customer.

## Tests of brands and frameworks

- Brand tests load the samples in one framework, with a few configs: at least two that hold the extremes of the controls together, and about four
  ordinary ones that differ from each other.
  The brands are in `framework-tests/brands.ts` and the test is `framework-tests/brands.test.ts`.
- Framework tests compare the frameworks with each other. Every framework draws each sample the same: no fault. One framework draws one sample
  differently: a fault of that component or that framework. One framework draws every sample differently: a fault of that framework.

## Work in this repository

- An element is one folder with its source, styles, guidance, three samples and one spec file. `TICKETS.md` says how elements are listed and tested.
- `npm test` runs every test. It stays under 60 seconds.
- The tests of brands, frameworks and the built library run in Chromium, Firefox and WebKit. A fault in one engine is a fault of the library.
- `build-times.md` holds the estimate and the actual time of each piece of work. No work starts before its estimate is committed there, fixes and test
  work included. The actual time is added in the commit that ends the work.
