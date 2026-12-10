# agenda-slide

- Kind: component of the group slides
- Element: `src/components/slides/agenda-slide`
- Spec file: `src/components/slides/agenda-slide/agenda-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/agenda-slide/agenda-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-agenda-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-agenda-slide__layout--panel`
- [ ] the classes of its parts: `__layout`, `__layout--panel`, `__panel`, `__panel-heading`, `__panel-text`, `__rows`
