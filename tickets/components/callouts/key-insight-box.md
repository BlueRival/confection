# key-insight-box

- Kind: component of the group callouts
- Element: `src/components/callouts/key-insight-box`
- Spec file: `src/components/callouts/key-insight-box/key-insight-box.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/key-insight-box/key-insight-box.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-key-insight-box`
- [x] Renders `bx-key-insight-box` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-key-insight-box`: settings

- [ ] `figure` (`string`, default `''`): what it changes; the attribute `figure`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `source` (`string`, default `''`): what it changes; the attribute `source`
- [ ] `strong` (`boolean`, default `false`): what it changes; the attribute `strong`, which the component writes back

### `bx-key-insight-box`: slots

- [ ] the default slot: The supporting text: 1 to 2 sentences.

### `bx-key-insight-box`: parts

- [ ] part `base`: The box surface.
- [ ] part `body`: The supporting text region.
- [ ] part `figure`: The large figure.
- [ ] part `label`: The short label above the finding.
- [ ] part `main`: The region that holds the figure and the text.
- [ ] part `source`: The source line.
- [ ] part `text`: The region that holds the finding, the supporting text, and the source.
- [ ] part `title`: The finding, drawn as a heading.

### `bx-key-insight-box`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-key-insight-box--strong`
- [ ] modifier `.bx-key-insight-box__main--with-figure`
- [ ] the classes of its parts: `__body`, `__figure`, `__label`, `__main`, `__main--with-figure`, `__source`, `__text`, `__title`
