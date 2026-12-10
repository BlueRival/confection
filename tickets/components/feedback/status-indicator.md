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

- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `status` (`string`, default `'unknown'`): what it changes; the attribute `status`, which the component writes back

### `bx-status-indicator`: parts

- [ ] part `announcer`: The visually hidden live region.
- [ ] part `container`: The glyph and the text together.
- [ ] part `detail`: The detail line, when set.
- [ ] part `glyph`: The status icon.
- [ ] part `label`: The status word.
- [ ] part `mark`: The box that holds the glyph and the pulse.
- [ ] part `name`: The service name, when set.

### `bx-status-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-status-indicator--changed`
- [ ] modifier `.bx-status-indicator--degraded`
- [ ] modifier `.bx-status-indicator--maintenance`
- [ ] modifier `.bx-status-indicator--operational`
- [ ] modifier `.bx-status-indicator--outage`
- [ ] the classes of its parts: `__detail`, `__glyph`, `__label`, `__mark`, `__name`, `__text`
