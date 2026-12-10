# success-callout

- Kind: component of the group callouts
- Element: `src/components/callouts/success-callout`
- Spec file: `src/components/callouts/success-callout/success-callout.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/success-callout/success-callout.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-success-callout`
- [x] Renders `bx-success-callout` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-success-callout`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-success-callout`: slots

- [ ] the default slot: The message.
- [ ] slot `actions`: 1 or 2 links or buttons for the next step.

### `bx-success-callout`: parts

- [ ] part `actions`: The actions row.
- [ ] part `base`: The callout surface.
- [ ] part `body`: The message region.
- [ ] part `icon`: The success icon.
- [ ] part `title`: The title text.

### `bx-success-callout`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
