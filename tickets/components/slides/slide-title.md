# slide-title

- Kind: component of the group slides
- Element: `src/components/slides/slide-title`
- Spec file: `src/components/slides/slide-title/slide-title.spec.ts`
- Run: `npm run test:elements -- src/components/slides/slide-title/slide-title.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-slide-title`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-slide-title--preview`
- [ ] modifier `.bx-slide-title--section-slide`
- [ ] modifier `.bx-slide-title--title-slide`
- [ ] the classes of its parts: `__body`, `__eyebrow`, `__heading`, `__subtitle`, `__title`
