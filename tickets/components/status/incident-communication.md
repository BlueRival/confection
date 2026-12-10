# incident-communication

- Kind: component of the group status
- Element: `src/components/status/incident-communication`
- Spec file: `src/components/status/incident-communication/incident-communication.spec.ts`
- Run: `npm run test:elements -- src/components/status/incident-communication/incident-communication.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-incident-communication`
- [x] Renders `bx-incident-communication` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-incident-communication`: settings

- [ ] `action` (`string`, default `''`): what it changes; the attribute `action`
- [ ] `affected` (`AffectedService[]`, default `[]`): what it changes
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `nextUpdate` (`string`, default `''`): what it changes; the attribute `next-update`
- [ ] `nextUpdateDatetime` (`string`, default `''`): what it changes; the attribute `next-update-datetime`
- [ ] `stage` (`string`, default `''`): what it changes; the attribute `stage`, which the component writes back
- [ ] `updates` (`IncidentUpdate[]`, default `[]`): what it changes

### `bx-incident-communication`: slots

- [ ] the default slot: Links in the side column, such as "View service status".

### `bx-incident-communication`: parts

- [ ] part `action`: The block that says what to do now.
- [ ] part `affected`: The list of affected services.
- [ ] part `base`: The entry.
- [ ] part `eyebrow`: The line above the title.
- [ ] part `header`: The row that holds the eyebrow, the title, and the stage pill.
- [ ] part `links`: The region that holds the default slot.
- [ ] part `main`: The main column.
- [ ] part `next`: The line with the time of the next update.
- [ ] part `side`: The side column.
- [ ] part `status`: A status pill: the stage in the header, the stage of an update, or the status of a service.
- [ ] part `title`: The heading element.
- [ ] part `update`: One update.
- [ ] part `updates`: The ordered list of updates, newest first.

### `bx-incident-communication`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-incident-communication__update--current`
- [ ] modifier `.bx-incident-communication__update--error`
- [ ] modifier `.bx-incident-communication__update--success`
- [ ] modifier `.bx-incident-communication__update--warning`
- [ ] the classes of its parts: `__action`, `__action-text`, `__action-title`, `__affected`, `__header`, `__heading`, `__label`, `__layout`, `__main`, `__next`, `__service`, `__side`, `__text`, `__time`, `__title`, `__update`, `__update--current`, `__update--error`, `__update--success`, `__update--warning`, `__update-head`, `__updates`
