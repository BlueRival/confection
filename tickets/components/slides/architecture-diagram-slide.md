# architecture-diagram-slide

- Kind: component of the group slides
- Element: `src/components/slides/architecture-diagram-slide`
- Spec file: `src/components/slides/architecture-diagram-slide/architecture-diagram-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/architecture-diagram-slide/architecture-diagram-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-architecture-diagram-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-architecture-diagram-slide__layout--steps`
- [x] the classes of its parts: `__canvas`, `__diagram`, `__layout`, `__layout--steps`, `__step`, `__steps`
