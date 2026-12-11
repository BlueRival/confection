# draft-marker

- Kind: component of the group status
- Element: `src/components/status/draft-marker`
- Spec file: `src/components/status/draft-marker/draft-marker.spec.ts`
- Run: `npm run test:elements -- src/components/status/draft-marker/draft-marker.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-draft-marker`
- [x] Renders `bx-draft-marker` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-draft-marker`: settings

- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `variant` (`string`, default `'label'`): what it changes; the attribute `variant`, which the component writes back

### `bx-draft-marker`: parts

- [x] part `base`: The marker.
- [x] part `detail`: The version or the date, when `detail` is set.
- [x] part `label`: The word "Draft".

### `bx-draft-marker`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-draft-marker--banner`
- [x] modifier `.bx-draft-marker--lg`
- [x] the classes of its parts: `__detail`, `__label`
