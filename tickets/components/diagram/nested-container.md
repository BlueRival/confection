# nested-container

- Kind: component of the group diagram
- Element: `src/components/diagram/nested-container`
- Spec file: `src/components/diagram/nested-container/nested-container.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/nested-container/nested-container.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-nested-container`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-nested-container--inset`
- [ ] the classes of its parts: `__canvas`, `__frame`, `__label`
