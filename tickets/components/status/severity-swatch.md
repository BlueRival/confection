# severity-swatch

- Kind: component of the group status
- Element: `src/components/status/severity-swatch`
- Spec file: `src/components/status/severity-swatch/severity-swatch.spec.ts`
- Run: `npm run test:elements -- src/components/status/severity-swatch/severity-swatch.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-severity-swatch`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-severity-swatch--critical`
- [x] modifier `.bx-severity-swatch--high`
- [x] modifier `.bx-severity-swatch--low`
- [x] modifier `.bx-severity-swatch--medium`
