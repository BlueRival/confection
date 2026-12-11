# edge-label

- Kind: component of the group diagram
- Element: `src/components/diagram/edge-label`
- Spec file: `src/components/diagram/edge-label/edge-label.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/edge-label/edge-label.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-edge-label`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-edge-label--on-subtle`
- [ ] modifier `.bx-edge-label--on-surface`
- [x] the classes of its parts: `__canvas`, `__plate`, `__text`
