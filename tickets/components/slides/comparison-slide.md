# comparison-slide

- Kind: component of the group slides
- Element: `src/components/slides/comparison-slide`
- Spec file: `src/components/slides/comparison-slide/comparison-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/comparison-slide/comparison-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-comparison-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-comparison-slide__cell--last`
- [x] modifier `.bx-comparison-slide__cell--recommended`
- [x] modifier `.bx-comparison-slide__mark--meets`
- [x] modifier `.bx-comparison-slide__mark--partly`
- [x] modifier `.bx-comparison-slide__option--recommended`
- [x] the classes of its parts: `__cell--last`, `__cell--recommended`, `__criterion`, `__grid`, `__key`, `__mark`, `__mark--meets`, `__mark--partly`, `__option`, `__option--recommended`, `__rating`, `__recommendation`, `__tag`
