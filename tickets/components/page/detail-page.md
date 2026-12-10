# detail-page

- Kind: component of the group page
- Element: `src/components/page/detail-page`
- Spec file: `src/components/page/detail-page/detail-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/detail-page/detail-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-detail-page`
- [x] Renders `bx-detail-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-detail-page`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`
- [ ] `statusVariant` (`string`, default `'neutral'`): what it changes; the attribute `status-variant`
- [ ] `tab` (`number`, default `0`): what it changes; the attribute `tab`, which the component writes back

### `bx-detail-page`: slots

- [ ] the default slot: The sections of the record: a `bx-tabs` with 1 `bx-tabs-panel` for each tab. Each panel holds `bx-detail-panel` tags.
- [ ] slot `actions`: The actions on the record: 1 primary action, then a `bx-dropdown-menu` for the rest.
- [ ] slot `breadcrumb`: The path to the record, a `bx-breadcrumb`.
- [ ] slot `message`: The result of an action, a `bx-alert-banner` that says it in 1 sentence.
- [ ] slot `summary`: The key facts under the header, a `bx-key-value-list` with `variant="inline"`.

### `bx-detail-page`: parts

- [ ] part `actions`: The region of the actions.
- [ ] part `base`: The page.
- [ ] part `breadcrumb`: The region of the breadcrumb.
- [ ] part `content`: The region of the tabs.
- [ ] part `eyebrow`: The line above the title.
- [ ] part `header`: The header.
- [ ] part `message`: The region of the message.
- [ ] part `status`: The status of the record, a status pill.
- [ ] part `summary`: The region of the key facts.
- [ ] part `title`: The title, a heading.
- [ ] part `title-row`: The row of the title and the status.
- [ ] part `titles`: The group of the eyebrow and the title row.

### `bx-detail-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__activity`, `__activity-item`, `__activity-text`, `__activity-time`, `__columns`, `__panel`, `__panel-header`, `__sections`, `__title-row`
