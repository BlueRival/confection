# boundary

- Kind: component of the group diagram
- Element: `src/components/diagram/boundary`
- Spec file: `src/components/diagram/boundary/boundary.spec.ts`
- Run: `npm run test:elements -- src/components/diagram/boundary/boundary.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-boundary`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-boundary--brand`
- [ ] the classes of its parts: `__canvas`, `__frame`, `__label`
