# timeline-slide

- Kind: component of the group slides
- Element: `src/components/slides/timeline-slide`
- Spec file: `src/components/slides/timeline-slide/timeline-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/timeline-slide/timeline-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-timeline-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-timeline-slide__marker--at-risk`
- [ ] modifier `.bx-timeline-slide__marker--complete`
- [ ] modifier `.bx-timeline-slide__marker--in-progress`
- [ ] modifier `.bx-timeline-slide__milestone--first`
- [ ] modifier `.bx-timeline-slide__milestone--last`
- [ ] modifier `.bx-timeline-slide__phase--span-1`
- [ ] modifier `.bx-timeline-slide__phase--span-2`
- [ ] modifier `.bx-timeline-slide__phase--span-3`
- [ ] modifier `.bx-timeline-slide__phase--span-4`
- [ ] modifier `.bx-timeline-slide__phase--span-5`
- [ ] modifier `.bx-timeline-slide__phases--count-3`
- [ ] modifier `.bx-timeline-slide__phases--count-4`
- [ ] modifier `.bx-timeline-slide__phases--count-5`
- [ ] modifier `.bx-timeline-slide__track--count-3`
- [ ] modifier `.bx-timeline-slide__track--count-4`
- [ ] modifier `.bx-timeline-slide__track--count-5`
- [ ] the classes of its parts: `__check`, `__date`, `__marker`, `__marker--at-risk`, `__marker--complete`, `__marker--in-progress`, `__marker-row`, `__milestone`, `__milestone--first`, `__milestone--last`, `__name`, `__phase`, `__phase--span-1`, `__phase--span-2`, `__phase--span-3`, `__phase--span-4`, `__phase--span-5`, `__phases`, `__phases--count-3`, `__phases--count-4`, `__phases--count-5`, `__report`, `__status`, `__track`, `__track--count-3`, `__track--count-4`, `__track--count-5`
