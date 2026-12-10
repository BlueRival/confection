# freshness-banner

- Kind: component of the group status
- Element: `src/components/status/freshness-banner`
- Spec file: `src/components/status/freshness-banner/freshness-banner.spec.ts`
- Run: `npm run test:elements -- src/components/status/freshness-banner/freshness-banner.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-freshness-banner`
- [x] Renders `bx-freshness-banner` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-freshness-banner`: settings

- [ ] `datetime` (`string`, default `''`): what it changes; the attribute `datetime`
- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `interval` (`string`, default `''`): what it changes; the attribute `interval`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `late` (`string`, default `'The update is late.'`): what it changes; the attribute `late`
- [ ] `stale` (`boolean`, default `false`): what it changes; the attribute `stale`, which the component writes back

### `bx-freshness-banner`: slots

- [ ] slot `action`: A button or a link that acts on the stale data, such as "Refresh now".

### `bx-freshness-banner`: parts

- [ ] part `action`: The region that holds the action.
- [ ] part `base`: The banner surface.
- [ ] part `content`: The region that holds the message and the detail.
- [ ] part `detail`: What is late and what the user should do, for the stale banner.
- [ ] part `icon`: The clock for fresh data, or the warning triangle for stale data.
- [ ] part `message`: The sentence with the time of the last update.

### `bx-freshness-banner`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-freshness-banner--stale`
- [ ] the classes of its parts: `__action`, `__content`, `__detail`, `__icon`, `__message`
