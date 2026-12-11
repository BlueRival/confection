# image

- Kind: component of the group media
- Element: `src/components/media/image`
- Spec file: `src/components/media/image/image.spec.ts`
- Run: `npm run test:elements -- src/components/media/image/image.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-image`
- [x] Renders `bx-image` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-image`: settings

- [x] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [ ] `corners` (`string`, default `'rounded'`): what it changes; the attribute `corners`, which the component writes back
- [x] `framed` (`boolean`, default `false`): what it changes; the attribute `framed`, which the component writes back
- [ ] `ratio` (`string`, default `'16x9'`): what it changes; the attribute `ratio`, which the component writes back

### `bx-image`: slots

- [x] the default slot: The picture: an `img` or an inline `svg`. It fills the frame.

### `bx-image`: parts

- [x] part `base`: The figure.
- [x] part `caption`: The line under the frame.
- [x] part `frame`: The box that sets the aspect ratio, the corners, and the border.

### `bx-image`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-image--1x1`
- [x] modifier `.bx-image--21x9`
- [ ] modifier `.bx-image--3x2`
- [x] modifier `.bx-image--4x3`
- [x] modifier `.bx-image--framed`
- [x] modifier `.bx-image--square`
- [ ] the classes of its parts: `__caption`, `__frame`, `__img`
