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

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`

### `bx-status-page`: slots

- [ ] the default slot: The services, as `bx-status-service` tags, and the notices, as `bx-status-notice` tags.
- [ ] slot `history`: The table of the past 90 days, normally a `bx-table`.
- [ ] slot `history-link`: The link to the full history, below the table.
- [ ] slot `lead`: The line under the title: when the status was checked, how often, and the link to subscribe.

### `bx-status-page`: parts

- [ ] part `base`: The page.
- [ ] part `eyebrow`: The line above the title.
- [ ] part `heading`: The group of the eyebrow, the title, and the lead.
- [ ] part `history`: The section of the history.
- [ ] part `incidents`: The section of the active incidents.
- [ ] part `lead`: The line under the title.
- [ ] part `maintenance`: The section of the planned maintenance.
- [ ] part `none`: The sentence that says a section has no entry.
- [ ] part `notice`: One notice.
- [ ] part `notice-meta`: The line with the time and the link of a notice.
- [ ] part `notice-stage`: The stage of a notice, a status pill.
- [ ] part `notice-text`: The text of a notice.
- [ ] part `notice-title`: The heading of a notice.
- [ ] part `notices`: The list of notices of one section.
- [ ] part `overall`: The overall status.
- [ ] part `overall-text`: The line under the statement.
- [ ] part `overall-title`: The statement of the overall status, a heading.
- [ ] part `section-title`: The heading of a section.
- [ ] part `service`: One service.
- [ ] part `service-description`: What a service does for the user.
- [ ] part `service-list`: The list of services.
- [ ] part `service-name`: The name of a service.
- [ ] part `service-state`: The state of a service, a status pill.
- [ ] part `services`: The section of the services.
- [ ] part `title`: The heading element.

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

- [ ] modifier `.bx-status-page__overall--error`
- [ ] modifier `.bx-status-page__overall--info`
- [ ] modifier `.bx-status-page__overall--success`
- [ ] modifier `.bx-status-page__overall--warning`
- [ ] the classes of its parts: `__columns`, `__heading`, `__none`, `__notice`, `__notice-head`, `__notice-text`, `__notice-title`, `__notices`, `__overall`, `__overall--error`, `__overall--info`, `__overall--success`, `__overall--warning`, `__overall-icon`, `__overall-text`, `__overall-title`, `__section`, `__service`, `__service-description`, `__service-name`, `__service-text`, `__services`
