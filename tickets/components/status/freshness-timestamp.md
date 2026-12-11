# freshness-timestamp

- Kind: component of the group status
- Element: `src/components/status/freshness-timestamp`
- Spec file: `src/components/status/freshness-timestamp/freshness-timestamp.spec.ts`
- Run: `npm run test:elements -- src/components/status/freshness-timestamp/freshness-timestamp.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-freshness-timestamp`
- [x] Renders `bx-freshness-timestamp` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-freshness-timestamp`: settings

- [x] `datetime` (`string`, default `''`): what it changes; the attribute `datetime`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `note` (`string`, default `''`): what it changes; the attribute `note`
- [ ] `state` (`string`, default `'fresh'`): what it changes; the attribute `state`, which the component writes back
- [x] `time` (`string`, default `''`): what it changes; the attribute `time`

### `bx-freshness-timestamp`: parts

- [x] part `base`: The line that holds the label, the time, and the note.
- [x] part `label`: The word before the time, such as "Updated".
- [x] part `note`: The state in words, for `stale` and `failed`.
- [x] part `time`: The time element.

### `bx-freshness-timestamp`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-freshness-timestamp--failed`
- [x] modifier `.bx-freshness-timestamp--stale`
- [x] the classes of its parts: `__label`, `__note`, `__time`
