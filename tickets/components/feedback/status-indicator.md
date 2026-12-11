# status-indicator

- Kind: component of the group feedback
- Element: `src/components/feedback/status-indicator`
- Spec file: `src/components/feedback/status-indicator/status-indicator.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/status-indicator/status-indicator.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-status-indicator`
- [x] Renders `bx-status-indicator` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-status-indicator`: settings

- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`
- [x] `status` (`string`, default `'unknown'`): what it changes; the attribute `status`, which the component writes back

### `bx-status-indicator`: parts

- [x] part `announcer`: The visually hidden live region.
- [x] part `container`: The glyph and the text together.
- [x] part `detail`: The detail line, when set.
- [ ] part `glyph`: The status icon.
- [x] part `label`: The status word.
- [x] part `mark`: The box that holds the glyph and the pulse.
- [x] part `name`: The service name, when set.

### `bx-status-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-status-indicator--changed`
- [x] modifier `.bx-status-indicator--degraded`
- [ ] modifier `.bx-status-indicator--maintenance`
- [x] modifier `.bx-status-indicator--operational`
- [x] modifier `.bx-status-indicator--outage`
- [x] the classes of its parts: `__detail`, `__glyph`, `__label`, `__mark`, `__name`, `__text`
