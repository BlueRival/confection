# speaker-notes-style

- Kind: component of the group slides
- Element: `src/components/slides/speaker-notes-style`
- Spec file: `src/components/slides/speaker-notes-style/speaker-notes-style.spec.ts`
- Run: `npm run test:elements -- src/components/slides/speaker-notes-style/speaker-notes-style.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-speaker-notes-style`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-speaker-notes-style--large`
- [x] the classes of its parts: `__cue`, `__heading`, `__paragraph`
