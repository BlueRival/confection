# status-page

- Kind: component of the group page
- Element: `src/components/page/status-page`
- Spec file: `src/components/page/status-page/status-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/status-page/status-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-status-page`, `bx-status-notice`, `bx-status-service`
- [x] Renders `bx-status-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-status-page`: settings

- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`

### `bx-status-page`: slots

- [ ] the default slot: The services, as `bx-status-service` tags, and the notices, as `bx-status-notice` tags.
- [x] slot `history`: The table of the past 90 days, normally a `bx-table`.
- [x] slot `history-link`: The link to the full history, below the table.
- [x] slot `lead`: The line under the title: when the status was checked, how often, and the link to subscribe.

### `bx-status-page`: parts

- [x] part `base`: The page.
- [x] part `eyebrow`: The line above the title.
- [x] part `heading`: The group of the eyebrow, the title, and the lead.
- [x] part `history`: The section of the history.
- [x] part `incidents`: The section of the active incidents.
- [x] part `lead`: The line under the title.
- [x] part `maintenance`: The section of the planned maintenance.
- [x] part `none`: The sentence that says a section has no entry.
- [x] part `notice`: One notice.
- [x] part `notice-meta`: The line with the time and the link of a notice.
- [x] part `notice-stage`: The stage of a notice, a status pill.
- [x] part `notice-text`: The text of a notice.
- [x] part `notice-title`: The heading of a notice.
- [x] part `notices`: The list of notices of one section.
- [x] part `overall`: The overall status.
- [x] part `overall-text`: The line under the statement.
- [x] part `overall-title`: The statement of the overall status, a heading.
- [x] part `section-title`: The heading of a section.
- [x] part `service`: One service.
- [x] part `service-description`: What a service does for the user.
- [x] part `service-list`: The list of services.
- [x] part `service-name`: The name of a service.
- [x] part `service-state`: The state of a service, a status pill.
- [x] part `services`: The section of the services.
- [x] part `title`: The heading element.

### `bx-status-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-status-notice`: settings

- [ ] `datetime` (`string`, default `''`): what it changes; the attribute `datetime`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `kind` (`string`, default `''`): what it changes; the attribute `kind`
- [ ] `stage` (`string`, default `''`): what it changes; the attribute `stage`
- [ ] `when` (`string`, default `''`): what it changes; the attribute `when`

### `bx-status-notice`: slots

- [ ] the default slot: The text of the notice: what is affected and what to expect.

### `bx-status-notice`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-status-service`: settings

- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `state` (`string`, default `''`): what it changes; the attribute `state`

### `bx-status-service`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-status-page__overall--error`
- [x] modifier `.bx-status-page__overall--info`
- [x] modifier `.bx-status-page__overall--success`
- [ ] modifier `.bx-status-page__overall--warning`
- [ ] the classes of its parts: `__columns`, `__heading`, `__none`, `__notice`, `__notice-head`, `__notice-text`, `__notice-title`, `__notices`, `__overall`, `__overall--error`, `__overall--info`, `__overall--success`, `__overall--warning`, `__overall-icon`, `__overall-text`, `__overall-title`, `__section`, `__service`, `__service-description`, `__service-name`, `__service-text`, `__services`
