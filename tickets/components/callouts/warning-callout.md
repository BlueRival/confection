# warning-callout

- Kind: component of the group callouts
- Element: `src/components/callouts/warning-callout`
- Spec file: `src/components/callouts/warning-callout/warning-callout.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/warning-callout/warning-callout.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-warning-callout`
- [x] Renders `bx-warning-callout` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-warning-callout`: settings

- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-warning-callout`: slots

- [x] the default slot: The message.
- [x] slot `actions`: 1 or 2 links or buttons for the next step.

### `bx-warning-callout`: parts

- [x] part `actions`: The actions row.
- [x] part `base`: The callout surface.
- [x] part `body`: The message region.
- [x] part `icon`: The warning icon.
- [x] part `title`: The title text.

### `bx-warning-callout`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
