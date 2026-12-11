# kpi-slide

- Kind: component of the group slides
- Element: `src/components/slides/kpi-slide`
- Spec file: `src/components/slides/kpi-slide/kpi-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/kpi-slide/kpi-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-kpi-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-kpi-slide__grid--3`
- [x] modifier `.bx-kpi-slide__grid--4`
- [x] modifier `.bx-kpi-slide__grid--6`
- [x] the classes of its parts: `__cell`, `__grid`, `__grid--3`, `__grid--4`, `__grid--6`
