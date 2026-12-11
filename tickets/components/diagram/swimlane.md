# swimlane

- Kind: component of the group diagram
- Element: `src/components/diagram/swimlane`
- Spec file: `src/components/diagram/swimlane/swimlane.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/swimlane/swimlane.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-swimlane`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-swimlane--alternate`
- [ ] the classes of its parts: `__band`, `__canvas`, `__detail`, `__header`, `__title`
