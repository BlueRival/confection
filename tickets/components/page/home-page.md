# home-page

- Kind: component of the group page
- Element: `src/components/page/home-page`
- Spec file: `src/components/page/home-page/home-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/home-page/home-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-home-page`
- [x] Renders `bx-home-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-home-page`: settings

- [x] `asideHeading` (`string`, default `''`): what it changes; the attribute `aside-heading`
- [x] `asideLinkHref` (`string`, default `'#'`): what it changes; the attribute `aside-link-href`
- [x] `asideLinkLabel` (`string`, default `''`): what it changes; the attribute `aside-link-label`
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `helpHeading` (`string`, default `'Get help'`): what it changes; the attribute `help-heading`
- [x] `lead` (`string`, default `''`): what it changes; the attribute `lead`
- [ ] `news` (`HomeNewsItem[]`, default `[]`): what it changes
- [x] `newsHeading` (`string`, default `'Updates'`): what it changes; the attribute `news-heading`
- [x] `newsLinkHref` (`string`, default `'#all-news'`): what it changes; the attribute `news-link-href`
- [x] `newsLinkLabel` (`string`, default `'All updates'`): what it changes; the attribute `news-link-label`
- [ ] `tasks` (`HomeTask[]`, default `[]`): what it changes
- [x] `tasksHeading` (`string`, default `'What do you want to do?'`): what it changes; the attribute `tasks-heading`

### `bx-home-page`: slots

- [x] the default slot: The main task: a `bx-button`, and a `bx-link` for the second way in. They sit in the hero.
- [x] slot `alerts`: Up to 2 `bx-alert-banner` tags above the hero.
- [x] slot `figures`: The figures of the status panel, as `bx-stat-block` tags. Each is a list item.
- [x] slot `help`: The help: the contact facts, the actions, and a note. The page draws the panel around them.
- [x] slot `hero-aside`: The status of the service beside the heading of the status panel, normally a status pill.

### `bx-home-page`: parts

- [x] part `alerts`: The region of the alerts.
- [x] part `band`: The brand band along the top edge of the hero.
- [x] part `base`: The page.
- [x] part `eyebrow`: The line above the heading that names the owner of the service.
- [x] part `figures`: The list of figures.
- [x] part `help`: The section of the help.
- [x] part `help-panel`: The panel that holds the help.
- [x] part `help-title`: The heading of the help.
- [x] part `hero`: The hero section.
- [x] part `hero-lead`: The sentence about the service.
- [x] part `hero-text`: The group of the eyebrow, the heading, the lead, and the main task.
- [x] part `hero-title`: The heading, the `h1` of the page.
- [x] part `main-task`: The region of the main task.
- [x] part `status`: The status panel beside the hero text.
- [x] part `status-link`: The link under the figures.
- [x] part `status-title`: The heading of the status panel.
- [x] part `task`: One task card.
- [x] part `task-link`: The link of a task. It covers the card.
- [x] part `top-tasks`: The section of the task cards.
- [x] part `top-tasks-title`: The heading of the tasks.
- [x] part `update`: One update.
- [x] part `updates`: The section of the updates.
- [x] part `updates-link`: The link to all updates.
- [x] part `updates-title`: The heading of the updates.

### `bx-home-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-home-page__hero-body--solo`
- [x] the classes of its parts: `__alerts`, `__figures`, `__help`, `__hero`, `__hero-actions`, `__hero-aside`, `__hero-body`, `__hero-body--solo`, `__hero-text`, `__lead`, `__news`, `__news-item`, `__news-title`, `__section`, `__section-header`, `__split`, `__task`, `__task-art`, `__task-content`, `__task-icon`, `__task-link`
