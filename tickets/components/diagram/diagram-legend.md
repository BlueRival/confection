# diagram-legend

- Kind: component of the group diagram
- Element: `src/components/diagram/diagram-legend`
- Spec file: `src/components/diagram/diagram-legend/diagram-legend.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/diagram-legend/diagram-legend.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-diagram-legend`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-diagram-legend--stacked`
- [ ] modifier `.bx-diagram-legend__list--columns`
- [ ] the classes of its parts: `__canvas`, `__group`, `__item`, `__label`, `__list`, `__list--columns`, `__symbol`, `__title`
