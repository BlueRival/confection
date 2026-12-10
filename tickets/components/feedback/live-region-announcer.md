# live-region-announcer

- Kind: component of the group feedback
- Element: `src/components/feedback/live-region-announcer`
- Spec file: `src/components/feedback/live-region-announcer/live-region-announcer.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/live-region-announcer/live-region-announcer.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-live-region-announcer`
- [x] Renders `bx-live-region-announcer` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-live-region-announcer`: events

- [ ] `bx-announce` (detail `{ message: string; politeness: Politeness; }`): When a message is written to a region. `detail.message` and `detail.politeness`.

### `bx-live-region-announcer`: methods

- [ ] `announce(message: string, politeness?: string) => Promise<void>`: Queues a message on the region for its politeness and returns at once, without waiting for the queue to drain. An unknown politeness is read as polite.

### `bx-live-region-announcer`: parts

- [ ] part `assertive`: The region with `role="alert"` and `aria-live="assertive"`.
- [ ] part `polite`: The region with `role="status"` and `aria-live="polite"`.

### `bx-live-region-announcer`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__region`
