# Rules of Confection

Confection is an open source web component library and the builder that makes it from one config. It is published on npm as `confection`. Its home page
is https://bluerival.com/oss/confection.

## Core rule: any brand, through the global config alone

The library achieves compatibility with as many valid, polished corporate brands as possible through four controls in one config:

1. Font: the typefaces of headings, text and code.
2. Color: the brand colors, from which every other color is derived.
3. Corners: from square to fully round.
4. Lines: the thickness of borders, rules and strokes.

- A brand file states principles that apply to the whole system: its palette, corners, borders and lines, and fonts. Every token and component is
  derived from them. A color that the brand states is used exactly; a color that it leaves out is derived. No setting names a single component or part.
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
- Nothing in this repository names a company, an account, a host or a customer. Two exceptions: the project page names real companies whose
  public design is similar to a theme, as examples, and says that they have no connection with confection. The sign-in examples name the services whose
  accounts people sign in with.

## What becomes a component

- The library holds building blocks, and many examples of composing them. A complex thing is a component only when it looks and works the same in
  almost every application, such as a chat session or a video player. What differs from product to product, such as a sign-in form, a header, a
  footer, a navigation or a page, is an example.
- A component hides some tedious, repeated detail from its user: behavior, state, accessibility, measuring, or a layout that is hard to get right. A
  wrapper around parts that its user still controls one by one is not a component.
- An arrangement of components that is worth showing is an example, in `src/examples`. It adds no tag, no class and nothing to download.
- A thing that differs from a component only in look or in a detail is a setting of that component.
- Whether a thing is a token, a component, a layout or an example, and what it is called, follows what most of the robust, complete libraries in
  production do. Another choice needs its reason on the issue.

## Tests of brands and frameworks

- Brand tests load the samples in one framework, with a few configs: at least two that hold the extremes of the controls together, and about four
  ordinary ones that differ from each other.
  The brands are in `framework-tests/brands.ts` and the test is `framework-tests/brands.test.ts`.
- Framework tests compare the frameworks with each other. Every framework draws each sample the same: no fault. One framework draws one sample
  differently: a fault of that component or that framework. One framework draws every sample differently: a fault of that framework.

## Work in this repository

- An element is one folder with its source, styles, guidance, three samples and one spec file. `ELEMENTS.md` says how elements are listed and tested.
- `npm test` runs every test. It stays under 3 minutes; above that, work stops until it is fast again.
- The tests of brands, frameworks and the built library run in Chromium, Firefox and WebKit. A fault in one engine is a fault of the library.

## Build, test and pull requests

- Commands: `npm ci`, `npm run build:all`, `npm run -s check` (type check), `npm test` (every test), `npm run test:trial` (the trial applications).
  `CONTRIBUTING.md` says what each needs.
- Every change has an issue and its own branch, and one pull request closes one issue with `Closes #<number>`.
- The pull request fills in the template: `## Change log` lists what a user would notice (`Internal:` for a change with nothing for users), and
  `## Change scope` holds one line, `change_scope: revision`, `minor` or `major`. Never set the version, a tag, `CHANGELOG.md` or
  `site/pages/overview/history.md` by hand: the release queue writes them (`RELEASING.md`).
- Run `npm run -s sizes:write` and `npm run -s build:site-demo` before committing a change to the library, so the recorded download sizes and the
  demo libraries of the website match it.
- Coverage stays at 90 percent or more for lines, functions, statements and branches. `npm run -s metrics:write` records the numbers of
  `metrics.json` (`CONTRIBUTING.md`); a change of the coverage alone does not need it.

## Procedures

Read the procedure in `.agents/` before doing that work:

| Read                       | When                                                                  |
| -------------------------- | --------------------------------------------------------------------- |
| `.agents/add-element.md`   | Adding a component, layout, token group, font or icon to the library. |
| `.agents/fix-bug.md`       | Fixing a fault in the library, the builder or the tests.              |
| `.agents/add-node-line.md` | Node.js releases a new line, or a line reaches its end of life.       |
| `.agents/release.md`       | Releasing a version, or changing how releases work.                   |
