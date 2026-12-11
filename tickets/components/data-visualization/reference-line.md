# reference-line

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/reference-line`
- Spec file: `src/components/data-visualization/reference-line/reference-line.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/reference-line/reference-line.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-reference-line`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-reference-line__line--threshold`
- [x] modifier `.bx-reference-line__line--today`
- [x] the classes of its parts: `__chip`, `__chip-text`, `__label`, `__line`, `__line--threshold`, `__line--today`
