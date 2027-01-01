# Change log

Every version before 1.0.0 is a pre-release. On this line a change that breaks a user of the library raises the second number, as in 0.2.0 to 0.3.0, and
its entry says how to upgrade. Any other change raises the third number. The `confection` versions on npm up to 0.1.1 are an unrelated tool from 2012,
and nothing upgrades from them.

The release queue writes an entry here for every version it releases, from the change log section of the pull request.

## 0.46.5 - 2027-01-01

- SECURITY.md says that version 0 is strictly for non-production use, and that all our software is used at your own risk and has no warranty.
- SECURITY.md no longer promises a time for an answer or a fix for version 0.

## 0.46.4 - 2026-12-31

- Internal: the tests of popups in a dialog take less than half the time.

## 0.46.3 - 2026-12-31

- Internal: a slow package server of Ubuntu no longer fails a check.
- Internal: the release step that measures the time of a release no longer fails.
- Internal: the tests of the media player take less than 10 seconds and wait for no sound device.

## 0.46.2 - 2026-12-31

- Internal: the library tests run in three groups, and the brand builder tests do a third less work.
- Internal: a release no longer waits until npm shows its version.

## 0.46.1 - 2026-12-31

- Added: a group of examples, Address Forms: the address form of 16 countries, and one for any other country. The example "Address form" is now "United States" and "United Kingdom" in that group.
- Internal: the test that draws every example takes half the time.

## 0.46.0 - 2026-12-31

- Added: a level of `cf-pyramid-chart` can be split into parts with `children`, each with its own name and value.
- Added: `cf-table` has `fill-cells`, which fills each cell that has a `tone` with the color of the tone.
- Added: example pages: three home pages, three product pages, three landing pages and three blog posts.
- Added: the sign-in page example has ten versions: a password, single sign-on, a code by email, a passkey, and accounts of Google, Outlook, Microsoft, iCloud and LinkedIn.
- Added: `legend-only` on `cf-status-strip` draws its legend alone, for a page that shows the history of several services. With `hide-legend`, the line that says that a block opens is hidden too.
- Changed: `cf-funnel-chart` has a new design, and shows the loss from each stage to the next. The new setting `shape` chooses between `columns` and `smooth`.
- Changed: `cf-pyramid-chart` has a new design with levels of the same height. Before, the area of a level followed its value.
- Changed: the example groups Pages and Screens are one group, Pages. The former example Home page is now Service start page.
- Removed: `cf-matrix-grid`. Upgrade: use `cf-table` with `fill-cells`, as the example "Status matrix" shows. A cell is `{ text, tone, icon, iconOnly }`.
- Fixed: checking the stylesheet of a component of your own took seconds when it held a very long number.
- Fixed: `cf-status` broke a word in two when the text beside it needed the room.
- Internal: a test of the parcel app says at which step it stops.
- Internal: a tool of the tests uses a version of ws without known vulnerabilities.

## 0.45.0 - 2026-12-30

- Added: `cf-side-navigation` draws headings, lines, disabled entries, warnings and entries that are actions; `cf-primary-navigation` draws icons, disabled entries and actions. Both report a choice with `cf-select`.
- Added: a menu marks the entry of the page that is open, with `current`.
- Added: components of your own. The config key `components` names their folders, and the build makes each one a component for plain HTML and every framework. CUSTOM-COMPONENTS.md describes the files.
- Changed: `cf-dropdown-menu`, `cf-context-menu`, `cf-menubar`, `cf-side-navigation` and `cf-primary-navigation` take one kind of entry. Upgrade: in the entries of the three menus, rename the nested `items` to `children`, and rename the setting `menus` of `cf-menubar` to `items`.
- Fixed: the names inside a group of `cf-side-navigation` start under the name of the group.
- Fixed: The change of a field inside tabs, a stepper or an opened table row is heard on the component around it and above. The same holds for a dialog, an accordion or another component that opens and closes inside another.

## 0.44.0 - 2026-12-30

- Added: The status strip has blocks of a year, a month, a week, a day, an hour or a minute (`step`), and a person can open a block down to the step `finest`. The event `cf-open` tells which period is open.
- Added: The status strip has the statuses `partial` and `maintenance`, and the setting `statuses` names the ones that a page uses.
- Added: `cf-diagram-canvas` and `cf-sequence-diagram` draw from `data`, one JSON object with `nodes` and `links`. A node with `nodes` of its own is a group, `row` and `column` place a node by hand, and an element with `slot` set to the id of a node shows in its place.
- Added: `cf-tree-view` shows an element with `slot` set to the id of a node in the row of that node, and one with the id and `-end` at the end of the row, such as a button.
- Added: `detail` of a node takes a list of texts, such as a size and a date, that line up in columns at every level.
- Added: `cf-band--sticky` keeps the bar of a header at the top of the window, and `cf-band--canvas` has the background of the page.
- Added: `cf-grid--side-fit`, a side column as wide as its content.
- Added: `sticky` on `cf-side-navigation`: the menu stays in view below the header.
- Added: `cf-confidence-indicator` takes a percentage in `percent`, or the names of your own scale in `levels`, as many as you need.
- Changed: The status strip takes a period and the ranges that were not operational. Upgrade: set `start` and `end`, and give `data` as `[{ start, end, status, note }]` with only the days or times that were not operational. A day without a time is the whole day.
- Changed: the two diagrams do not read tags between their own any more. Upgrade: write each `cf-diagram-node` and `cf-diagram-group` as an entry of `nodes`, each `cf-connector` as an entry of `links`, and a `grid-area` as `row` and `column`.
- Changed: `cf-diagram-node` takes the address of a logo in `src`. Upgrade: replace an element with `slot="icon"` by `src` with the address of the picture.
- Changed: `cf-split-panel-screen` is `cf-split-panel`, in the group of the layout primitives. Upgrade: rename the tag and its classes; its settings, slots and events are the same.
- Changed: `cf-list-and-detail` is in the group of the layout primitives. Nothing changes in its use.
- Changed: `cf-tag` is the one short label. It shows a category, a state with `tone` and `mark="tone"`, a count with `count`, or a change with `mark="increase"`, `decrease` or `unchanged`. Upgrade: replace `variant="brand"` with `tone="brand"`.
- Removed: `cf-app-shell`. Upgrade: use the example App shell: a `cf-link variant="skip"`, a header with `cf-band cf-band--sticky`, and a `cf-grid cf-grid--side-start cf-grid--side-fit` with a `cf-side-navigation sticky` and your `main`.
- Removed: `cf-slide-frame` and `cf-slide-footer`. Upgrade: copy the frame of an example of the group Slides: a `section` with `cf-band cf-stack` and the shape 16:9 in its style, a `cf-heading` as its title, and a `cf-cluster cf-cluster--between` as its footer.
- Removed: `cf-badge`. Upgrade: write `cf-tag` with the same `label`, `count`, `max`, `counts`, `tone` and `solid`, and add `size="small"`.
- Removed: `cf-delta-indicator`. Upgrade: write `cf-tag` with `mark="increase"`, `decrease` or `unchanged`, the amount as its `label`, and `tone="success"` or `error` for what the change means.
- Removed: `form="pill"` of `cf-status`. Upgrade: write `cf-tag mark="tone"` with the same `tone` and `label`.
- Fixed: `cf-tree-view` moves every level further in. It stopped after the eighth.
- Fixed: `cf-stat-block` and `cf-metric-strip` tell a screen reader the direction of a change in the language of the page.

## 0.43.0 - 2026-12-30

- Added: `cf-click`, `cf-key-down`, `cf-key-up`, `cf-focus` and `cf-blur` on every component that a person can use, and `cf-input`, `cf-change` and `cf-invalid` on every field.
- Added: `event.source` on every event: the smallest component that the person used.
- Added: `cf-before-close` on the modal dialog, drawer, popover and alert banner. `preventDefault()` keeps them open. `cf-submit` on the form, with the answers.
- Added: a page Events in the component library, with a live sample, and a section on events on the page of every component.
- Added: every chart takes `annotations`, `references`, `hideTooltip`, `hideLegend`, `hideAxes` and `hideTable`, and sends `cf-point-focus` with the same detail.
- Added: a page All charts in the component library, with the settings, the data formats and a live sample, and an example Goals and limits.
- Added: reference lines in the candlestick and waterfall charts, and labels that are not days in the line and area charts.
- Added: `cf-chart`, one chart for bars, lines and areas, alone or together, with `display="spark"` for the small form and `expandable` to open the full chart from it.
- Added: examples of bar, line and area charts, bars with a line, changes up and down, a histogram, and small charts in text.
- Added: `cf-radial-chart`, one chart for bars and lines around a circle, alone or together, and examples of both.
- Added: several bars for each category, and bars for values below zero, around a circle.
- Added: the setting `order` of `cf-alluvial-chart`, one list of names for each stage, from the top.
- Added: seven palettes for charts and status displays: standard, brand, vivid, muted, contrast, monochrome and grayscale. `chart.defaultPalette` in the config sets it for all charts, `palette` for one chart, legend or ring.
- Added: The treemap takes data nested to any depth. A click, a tap or the Enter key on a tile opens its group, and a breadcrumb leads back. The new setting `path` opens a group from the page, and the event `cf-open` tells the page which group is open.
- Added: The new setting `folder` of the region map names the folder with your map files. Every country then opens into its states, provinces or other regions, and each map loads when a person opens it.
- Changed: an event ends at the outermost component, and events inside a `cf-form` end at the form. Upgrade: listen on the component, not on an element around it or on the document.
- Changed: one name for one kind of event. Upgrade: rename the listeners as follows, and compare `event.target` with the component when it holds other components.
- Now `cf-change`: `cf-toggle` (button), `cf-select` (calendar, clock face), `cf-items-change` (carousel), `cf-columns-change`, `cf-pages-change`, `cf-filter-change` (drill-down), `cf-filters-change`, `cf-picture-change`, `cf-section-change`, `cf-series-toggle`, `cf-item-change`, `cf-view-change`, `cf-step-change`, `cf-tab-change`, `cf-selection-change`, `cf-page-change` and `cf-page-size-change`.
- Now `cf-open` and `cf-close`: `cf-toggle` (accordion item, tree view, primary and side navigation), `cf-row-toggle`, `toggle` (details), `cf-drill-open` and `cf-drill-back`.
- Now `cf-open`: `cf-context-open` and `cf-region-open`. Now `cf-invalid`: `cf-form-invalid`. Now `cf-complete`: `cf-finish`. Now `cf-clear` and `cf-retry`: `clear` and `retry` (empty state).
- The `cf-close` of the alert banner comes after it closed. Prevent `cf-before-close` instead.
- Changed: one format for each kind of data. Upgrade: rename the fields as follows.
- Line chart, area chart and status strip: `date` is `label`. Line and area chart: the setting `dateLabel` is `categoryLabel`.
- Candlestick chart: `{ label, values: { open, high, low, close } }`. Range bar chart: `{ label, values: { low, high } }`.
- Heatmap: `data` is `[{ label, values }]`, and `series` holds the columns, in place of `rows` and `columns`.
- Scatter plot and bubble chart: `groups` is `series`, the `group` of an item is `series`, and an item has no `id`.
- Gantt chart: `tasks` is `data`, `phases` is `series`, and the `phase` of a task is `series`.
- The setting `reference` is `references`, a list.
- Changed: the color number of a series in these charts. Upgrade: `slot` is `color`.
- Changed: the color of a series is called `color` in every chart and in the legend. Upgrade: write `color: 3` where a series of a radar chart, a scatter plot, a bubble chart, a gantt chart or an item of a legend had `slot: 3`.
- Changed: a radar chart can take any of the eight colors.
- Changed: `scale` of the heatmap is `default` or `error`. Upgrade: remove `scale="blue"`, and write `error` for `red`; for other colors choose a `palette`.
- Changed: A tile in the group Other of a treemap shows its own group as one tile, and opens it.
- Changed: The first sample of the region map opens every country.
- Removed: the classes of chart axis, chart tooltip, chart annotation, reference line and chart with table fallback. Upgrade: use the settings of the chart.
- Removed: `cf-bar-chart`, `cf-line-chart`, `cf-area-chart`, `cf-combo-chart`, `cf-histogram`, `cf-diverging-bar-chart`, `cf-mini-bars` and `cf-sparkline`. Upgrade: use `cf-chart` as follows.
- `cf-bar-chart`: `type="bar"`. `cf-line-chart`: `type="line"`. `cf-area-chart`: `type="area"`.
- `cf-combo-chart`: set `type` on each entry of `series`.
- `cf-histogram`: count the values of each range, and give the ranges as labels of bars.
- `cf-diverging-bar-chart`: `type="bar"`, `orientation="horizontal"` and `color="sign"`.
- `cf-mini-bars` and `cf-sparkline`: `display="spark"` with `type="bar"` or `type="line"`.
- Removed: `cf-radial-bar-chart` and `cf-radial-line-chart`. Upgrade: use `cf-radial-chart`, with `type="line"` for the lines. The color number of a series is `color`, not `slot`.
- Removed: `cf-echart` and the dependency `echarts`, which makes the whole library 27 percent smaller. Upgrade: use the chart for the data, such as `cf-chart`, `cf-heatmap` or `cf-alluvial-chart`. A page that needs an option of ECharts itself installs `echarts` and draws it directly.
- Fixed: the menu of the chart layout samples is visible as a button with the text Actions.
- Fixed: a dialog closes with Escape while a chart inside it has the focus.
- Fixed: in the lanes of a Gantt chart, the name of a bar no longer touches its top edge.
- Fixed: state colors and chart colors that were too light on a light gray page are made darker until they can be seen.

## 0.42.3 - 2026-12-30

- Fixed: numeric text (`cf-numeric-text`) stood at the end of its line. It now starts where the other text styles start. Upgrade: set `text-align: end` where a list of your own needs it.
- Fixed: seven examples in the component library showed no drawing and no code: Burn-down and burn-up, Throughput, Settings menu, User menu, Address form, Command palette, and Form in steps.
- Fixed: in the component library, the example Create a record opens its dialog from the button, every time. Its code shows the script.

## 0.42.2 - 2026-12-30

- Fixed: The context menu is no longer cut off inside a modal dialog or by a part of the page that scrolls or clips.
- Fixed: The popup of the date picker, the date range picker and the color picker stays inside a window that has too little room above and under the field.

## 0.42.1 - 2026-12-30

- Fixed: the popup of `cf-date-picker`, `cf-date-range-picker` and `cf-color-picker` is whole inside a modal dialog and inside a part of the page that scrolls.
- Fixed: The menus of the dropdown menu, the combo button, the column chooser and the menubar, and the floating panel of the primary navigation, are no longer cut off inside a modal dialog or by a part of the page that scrolls or clips.
- Internal: a browser test of the brand builder waits for each added color.

## 0.42.0 - 2026-12-30

- Added: `cf-stat-block` has a `chart` slot for a trend chart, `link-text` for a link under the figure, `size="display"` for the one figure of a slide, and `variant="on-brand"`.
- Added: `cf-progress-bar` has `measure` for an amount against a limit, `variant="warning"`, and `status` for a line that names the state.
- Changed: `cf-metric-card` is removed. Upgrade: use `<cf-card><cf-stat-block ...></cf-stat-block></cf-card>` with the same settings; `variant` goes on the card, and the chart goes in the `chart` slot of the stat block. The example "Metric card" shows it.
- Changed: the `cf-big-number-block` classes are removed. Upgrade: use `cf-stat-block`: `size="large"` for the usual block, `size="display"` for the hero, `centered`, `variant="on-brand"`; the comparison becomes `delta`, `direction`, `sentiment` and `context`.
- Changed: `cf-meter-bar` is removed. Upgrade: use `<cf-progress-bar measure>`; `value` (the words) becomes `value-text`, `percent` becomes `value`, `state` becomes `variant` (`normal` is `default`), `size="small"` becomes `size="sm"`.
- Changed: `cf-meter-and-progress-chart` is renamed `cf-progress-chart`. Upgrade: change the tag name; its settings are the same.
- Changed: `cf-date-time-picker` is removed. Upgrade: put a `cf-date-picker` and a `cf-time-picker` in the `row` slot of a `cf-fieldset`, join the two values in the page, and set the error of the two together on the fieldset. The example "Date and time" shows it.
- Changed: `cf-time-range-picker` is removed. Upgrade: put two `cf-time-picker` elements in the `row` slot of a `cf-fieldset`, and set `min` of the second to the value of the first. The example "Start and end time" shows it.

## 0.41.0 - 2026-12-30

- Added: container widths `cf-container--narrow` and `cf-container--text`, the cluster kind `cf-cluster--bottom`, and a brand colored style of the `mark` tag.
- Added: examples of a sign-in page, error page, home page, section landing page, list page, record page, chart page, form on a page, search results page and of creating a record.
- Added: the layout class `cf-band`, a bar across the page for a header or a footer, with `--tight`, `--loose`, `--subtle`, `--brand`, `--line-below` and `--line-above`.
- Added: `collapsible`, `open` and `toggle-label` on `cf-primary-navigation`, and the event `cf-toggle`: below 800 pixels the list waits behind a menu button.
- Added: `header` on `cf-app-shell`: `fixed` keeps the header at the top, `static` lets it move with the page.
- Added: the examples Header, Footer and Screen title.
- Added: the combobox has `auto-highlight`. Set to false, no option is active while a person types and Enter keeps the typed text.
- Added: an option of the combobox, the multiselect and the time picker takes `icon` and `keywords`, and is found by every typed word in any order.
- Added: a step of `cf-stepper` holds content. The stepper shows the content of the current step with Continue and Back, checks a `cf-form` in the step before it goes on, sends `cf-continue`, `cf-step-change` and `cf-finish`, and shows the `done` slot after the last step. New settings: `finish-label`, `continue-label`, `back-label`, `no-actions`; new slots: `actions`, `done`.
- Changed: the tags `cf-sign-in-page`, `cf-error-page`, `cf-error-page-help-item`, `cf-home-page`, `cf-section-landing-page`, `cf-section-landing-card`, `cf-section-landing-group`, `cf-list-page`, `cf-detail-page`, `cf-detail-panel`, `cf-activity-item`, `cf-chart-page`, `cf-chart-page-item`, `cf-search-results-page`, `cf-search-result` and `cf-create-resource-flow` are removed. Upgrade: build the page from general components as the example of the same name shows; a section of a record is a `cf-card`, its history a `cf-timeline`, the filters of a list a `cf-filter-bar`, and the form of a new record a `cf-modal-dialog` or a page of its own.
- Changed: `cf-app-header` is removed. Upgrade: put a `header` element with the class `cf-band cf-band--brand` in the header slot of the app shell, with the name as a link and a `cf-primary-navigation collapsible variant="on-brand"` inside; the example Header shows it.
- Changed: `cf-app-footer` is removed. Upgrade: use a `footer` element with the class `cf-band`, a grid of `cf-link-list` and a line of text; the example Footer shows it.
- Changed: `cf-page-header-block` is removed. Upgrade: use `hr` with `cf-divider cf-divider--brand` above a `cf-band`; the example Header shows it.
- Changed: `cf-page-footer-block` is removed. Upgrade: use the example Footer; write the name of the site and its standard links as text and links.
- Changed: `cf-page-header` is removed. Upgrade: use a `header` with `cf-cluster cf-cluster--between cf-cluster--bottom`, a `cf-page-title` and a `cf-lead-paragraph`; the example Screen title shows it.
- Changed: the pages say over 150 components and layouts.
- Changed: the section `brand` of the config is removed, because nothing shows its words now. Upgrade: remove `brand` from the config, and write the name of the company and any statement in your own footer.
- Changed: the list of these three closes at once, without a motion.
- Changed: `cf-global-search` is removed. Upgrade: put a `cf-combobox` with `allow-custom` and `auto-highlight="false"` in a `<form role="search">` with a submit button, as the example "Site search" shows.
- Changed: `cf-command-palette` is removed. Upgrade: put a `cf-combobox` in a `cf-modal-dialog`, open it from your shortcut, and run the command on `change`, as the example "Command palette" shows.
- Changed: the config key `terms.serviceName` is removed. Upgrade: remove it from your config.
- Changed: the name of a `cf-stepper-step` is its `label` attribute. Upgrade: move the text between the tags into `label`.
- Changed: `cf-multi-step-form` and `cf-form-step` are removed. Upgrade: use `cf-stepper` with `cf-stepper-step label="..."`; `current` counts from 1 where `step` counted from 0; the page of answers is the last step; the confirmation goes in the `done` slot; a button that saves for later goes in the `actions` slot. The example "Form in steps" shows it.
- Changed: `cf-form-page` is removed. Upgrade: build the page from a container, a stack and a form, as the example "Form page" shows.
- Changed: the example "Form on a page" is named "Form page".
- Fixed: `sourceMaps`, `minify` and `obfuscate` with a value that is not true or false get a plain message.
- Fixed: the list of `cf-combobox`, `cf-multiselect` and `cf-time-picker` is no longer cut off inside `cf-modal-dialog` or a part of the page that scrolls.
- Fixed: a combobox that the page empties in answer to a choice no longer keeps the text of the choice.
- Fixed: the list of a combobox that was open before its dialog opened is no longer behind the dialog.

## 0.40.1 - 2026-12-30

- Internal: Bump minimatch from 11.0.12 to 11.0.31

## 0.40.0 - 2026-12-30

- Added: a sample of `cf-region-map` that shows one region by its counties.
- Added: the grid has a main column with a side column: `cf-grid--side-end` or `cf-grid--side-start`, and `cf-grid--side-narrow` for a quarter in place of a third. The columns lie one under the other in a narrow container.
- Added: the examples Access page, Review decision and Approval request.
- Added: the examples Status page and Incident notice.
- Added: four examples: Check your answers, Confirmation page, Task list, Page feedback.
- Added: ten examples: Title slide, Columns slide, Comparison slide, Image slide, Capability map slide, Layer stack slide, Timeline slide, Closing slide, Speaker notes, Cover page.
- Added: two examples: Dashboard, Settings screen.
- Changed: `cf-choropleth-map` is removed. Upgrade: use `<cf-region-map place="US">` with the map of the United States in `maps` (the file `us.json` of confection-geography), and name each state in `data` by its code, `{ id: 'US-CO', value }`, in place of `{ state: 'Colorado', value }`. The event `cf-point-focus` gives `id` and `name` in place of `state`.
- Changed: `cf-access-explainer-page` and `cf-access-explainer-section` are removed. Upgrade: build the page as the example Access page does, from `cf-page-title`, `cf-lead-paragraph`, a grid with a side column, `cf-in-page-navigation` and `cf-section-heading`.
- Changed: `cf-review-decision` is removed. Upgrade: build the screen as the example Review decision does, from a grid with a side column, two `cf-key-value-list`s with a `cf-status` on each check, and a `cf-card` with the form; show a `cf-callout` after the decision.
- Changed: `cf-approval-flow` and `cf-approval-stage` are removed. Upgrade: build the screen as the example Approval request does, from a `cf-card`, a `cf-status` pill, a horizontal `cf-timeline` for the stages, a `cf-callout` for the next step and buttons; the page keeps the state and confirms a withdrawal with a `cf-dialog`.
- Changed: `cf-status-page`, `cf-status-notice` and `cf-status-service` are removed. Upgrade: build the page as the example Status page does, from a strong `cf-callout` for the answer, `cf-card`s with a `cf-status` pill for incidents and planned work, a `cf-key-value-list` with a `cf-status` pill for each service, and `cf-status-strip` with a `cf-table` for the history.
- Changed: `cf-incident-communication` is removed. Upgrade: build the notice as the example Incident notice does, from a `cf-card`, a `cf-status` pill for the stage, a `cf-callout` for what to do, a `cf-timeline` for the updates and a `cf-key-value-list` for the services.
- Changed: `cf-check-your-answers` (with its section and row), `cf-confirmation-page`, `cf-task-list` and `cf-feedback-widget` are removed. Upgrade: build each from the examples "Check your answers", "Confirmation page", "Task list" and "Page feedback". The `review` slot of `cf-multi-step-form` takes any content; to open the step of an answer, set `step`, `returning` and `view`.
- Changed: the styles `slide-title`, `title-slide`, `agenda-item`, `two-column-slide`, `three-column-slide`, `comparison-slide`, `image-slide`, `capability-map-slide`, `layer-stack-slide`, `timeline-slide`, `phased-plan-sequence`, `closing-slide`, `speaker-notes-style` and `cover-page` are removed. Upgrade: build each from the examples of the same name in the groups Slides and Documents; the header of `slide-frame` replaces `slide-title`.
- Changed: `cf-dashboard` with `cf-dashboard-card`, and `cf-settings-screen` with `cf-settings-section`, `cf-settings-row` and `cf-settings-actions` are removed. Upgrade: build them from the examples "Dashboard" and "Settings screen"; the settings menu is `cf-tabs` with `orientation="vertical"`.
- Fixed: a horizontal timeline whose events have no time drew its line through the text. The text is now under the marks.
- Fixed: a long word in the detail of a timeline event ran out of its column. It now breaks.
- Fixed: a `cf-stack` inside a `cf-cluster` had no width, so its text broke after every word. It takes the width the other children leave.

## 0.39.0 - 2026-12-30

- Added: `cf-masonry` takes `direction="rows"` with `row-height`: rows of one height where each picture keeps its shape.
- Added: the functions `setTheme` and `readTheme` set the theme of the page, keep the choice and read it.
- Added: a value of `cf-key-value-list` can be another `cf-key-value-list`, and a row of `rows` can hold `rows`: a list inside a value, indented, to any depth.
- Added: `cf-gantt-chart` has `layout="lanes"`, a roadmap of bars in lanes on columns of quarters or months (`period`, `from`, `to`), and a task has a `status`.
- Added: `cf-legend` takes `interactive` (entries to press, with `hidden`, `min-visible` and the event `cf-series-toggle`), sections (`section` on an entry), `heading`, `framed`, `layout="columns"`, entries as `cf-legend-item` tags, and marks that are an icon or the symbol of a diagram.
- Added: `cf-dropdown-menu` takes the slots `trigger` (what the button holds) and `header` (content above the items), and `variant="plain"` for a trigger that brings its own look.
- Added: the examples User menu and Settings menu.
- Changed: `cf-theme-toggle` is removed. Upgrade: use a `cf-button-group selection="single"` whose `change` calls `setTheme`, as the example "Theme choice" shows; call `setTheme(readTheme())` when a page loads.
- Changed: `cf-address-entry` is removed. Upgrade: compose the address from `cf-fieldset`, `cf-form-layout` and fields, with the rules of `cf-form`, as the example "Address form" shows.
- Changed: the text keys of the address entry (`zipCode`, `streetAddress`, `unitLine`, `city`, `mailingAddress` and its messages) are removed. Upgrade: write these labels on your own fields.
- Changed: the `document-control-block` styles are removed. Upgrade: use `<cf-key-value-list variant="inline">` between two `<hr class="cf-divider">`.
- Changed: `cf-roadmap-chart` is removed. Upgrade: use `<cf-gantt-chart layout="lanes">`; `lanes` become `phases`, `initiatives` become `tasks` with `phase` in place of `lane`, and `start`, `end`, `from` and `to` are dates (`2026-10-01`) in place of quarters (`2026-Q4`).
- Changed: `cf-interactive-legend` is removed. Upgrade: use `<cf-legend interactive>` with the same `items`, `hidden` and event; add `show-values` to show the values; the part `item` of a button is now `button`.
- Changed: `cf-diagram-legend` is removed. Upgrade: use `<cf-legend heading="Legend" framed layout="columns">` with `<cf-legend-item symbol="node">` in place of `<cf-diagram-legend-item>` (`symbol` is now `color` unless set); `direction="down"` is `layout="vertical"`.
- Changed: `cf-user-menu` is removed. Upgrade: use `<cf-dropdown-menu variant="plain" align="end">` with a `<cf-avatar slot="trigger">` and the name, and the name and the account in an element with `slot="header"`, as the example User menu shows; give the items yourself, since Settings and Sign out are no longer the default.

## 0.38.0 - 2026-12-30

- Added: a series of `cf-line-chart` takes `plan: true`, for a plan, a target or a forecast: a dashed line in a neutral color.
- Added: `cf-link` takes `arrow="start"`, an arrow before the text that points back; `arrow` alone or `arrow="end"` is the arrow after the text.
- Added: `cf-empty-state` takes `compact`, for a small region such as a chart or a card.
- Added: `cf-callout` takes `plain`, which draws the line at the side only, for an aside in running text.
- Added: `cf-inline-message` takes `plain`, the form of the error under a field.
- Added: `cf-masonry` takes `direction="rows"` with `row-height`: rows of one height where each picture keeps its shape.
- Changed: the examples in the component library are grouped by kind. Upgrade: the address of an example page now holds its group, for example `examples-slides-agenda-slide--docs`.
- Changed: `cf-print-this-page` is removed. Upgrade: use `<cf-button icon-start="printer" label="Print this page" onclick="window.print()">`; the example Print control shows three forms.
- Changed: `cf-confidential-label` is removed. Upgrade: use `<cf-tag icon-name="lock" label="Confidential">`, with `solid` for the stricter level; the example Handling level shows it.
- Changed: the classes `cf-severity-swatch` are removed. Upgrade: use `<cf-status form="dot" tone="error" label="Critical">`, with the tones warning, info and neutral for the lower levels.
- Changed: `cf-freshness-banner` and `cf-freshness-timestamp` are removed. Upgrade: use `<cf-alert-banner variant="warning">` for the banner, and a line of text with a `<time>` element for the time, with `<cf-status tone="warning">` beside it when the data is old.
- Changed: `cf-burn-down-chart` and `cf-burn-up-chart` are removed. Upgrade: use `cf-line-chart` with the measured series and an ideal series with `plan: true`; the example Burn-down and burn-up shows the data of both.
- Changed: `cf-back-link` is removed. Upgrade: use `<cf-link arrow="start" variant="standalone" href="...">Back to Projects</cf-link>`; the text is yours to write.
- Changed: `cf-chart-empty-state` is removed. Upgrade: use `<cf-empty-state compact bordered heading="..." icon-name="chart">` with the explanation as its content.
- Changed: `cf-throughput-chart` is removed. Upgrade: use `cf-combo-chart` with a bar series of the counts and a line series of the average; the example Throughput has the lines that compute the average.
- Changed: the `address-block` styles are removed. Upgrade: write an `<address>` with the class `cf-caption-text` or `cf-body-text` and a line break after each line.
- Changed: `cf-site-identifier` is removed. Upgrade: use `cf-app-footer`, which draws the same row, or write the row with links and text.
- Changed: an `<address>` is upright, not in italics.
- Changed: the `inset-text` styles are removed. Upgrade: use `<cf-callout variant="neutral" plain>`, or `variant="brand"` for the brand line.
- Changed: the `recommendation-block` styles are removed. Upgrade: use `<cf-callout variant="brand">` with the action as its `heading` and the facts in a `cf-key-value-list`; the example Recommendation shows it.
- Changed: the `slide-number` and `page-number` styles are removed. Upgrade: write the number as text in the footer; `cf-slide-footer__number` and `cf-running-header-and-footer__end` set the type.
- Changed: the `slide-source-line` styles and `cf-source-reference-line` are removed. Upgrade: write `<p class="cf-caption-text"><strong>Source:</strong> ...</p>`.
- Changed: the `slide-eyebrow` styles are removed. Upgrade: use the class `cf-eyebrow-label`.
- Changed: `cf-inline-validation-message` is removed. Upgrade: use `<cf-inline-message variant="error" plain>`, or `variant="success"`.

## 0.37.1 - 2026-12-29

- Fixed: the search of the component library finds a component by any of its tags.
- Fixed: a tooltip no longer stays open on a touch screen after a tap elsewhere on the page.
- Internal: the recorded OpenSSF Scorecard score is the measured one, 8.8.

## 0.37.0 - 2026-12-29

- Added: the setting `inline` of the color picker (`cf-color-picker`) shows its color area in the page, with no popup.
- Added: in the brand builder, the colors are a list that is sorted by priority, by dragging, by the arrow keys or by two buttons.
- Added: SolidJS 2 is supported, from `design-system/solid`. It needs `solid-js` 2 and `@solidjs/web`.
- Changed: the component Exit this page (`cf-exit-this-page`) is removed. Upgrade: use a `cf-button` with `href` set to the page to leave for.
- Changed: the language selector (`cf-language-selector`) is removed. Upgrade: use a `cf-select` with the languages as its options.
- Changed: the second key color of a brand is always its accent. Upgrade: a brand whose second key color is a red, a green or a yellow gets that color as its accent, and its error, success or warning color moves 18 degrees away; look at the brand again after the upgrade.
- Changed: `design-system/solid` is now for SolidJS 2. Upgrade: if you use SolidJS 1.9, replace that path with `design-system/solid-1` in your imports.
- Fixed: in the brand builder, the editor of a made color is one panel in the page with a Close button, in place of a line and a popup.
- Fixed: every brand has the same palette names. Upgrade: the name `yellow-80` (step 80 of the warning family) is no longer offered by any brand: in the dark theme it is the fill of a warning. Use `yellow-60` or `yellow-90`.
- Internal: the demo links of the project page are three sections that open and close.
- Internal: the framework test no longer fails by one pixel in some runs in Firefox.

## 0.36.4 - 2026-12-29

- Internal: Bump the npm group across 2 directories with 1 update

## 0.36.3 - 2026-12-29

- Internal: the file of the color tokens is split into four files of at most 225 lines.
- Internal: the tests of the media player get their sound from a server address, which ends a test that failed now and then in WebKit on Linux.

## 0.36.2 - 2026-12-29

- Added: the brand builder says under each color what the pages use it for.
- Changed: the first color of a brand that is not its color of errors, warnings, success or information is its accent, whatever its hue. Before, a purple, a second blue or a pink beside a purple main color was not used for accent buttons.
- Changed: the theme Voltage has pink accent buttons.
- Changed: the theme Android has the default colors of the platform, slate blue on a nearly white page, where it had the purple scheme of Material Design 3.
- Changed: the theme iOS has the bright red, the green and the indigo of the system for Delete buttons, messages and accent buttons.
- Changed: a brand that states a main button with white text of less contrast than 4.5 gets white text on its other stated button and message colors too, where that reaches as much contrast.
- Fixed: the brand builder no longer marks the colors of a starting theme, or of a brand file that was opened, as changed by the visitor, and its warnings no longer say "you set" about them.
- Fixed: "Restore suggested color" in the brand builder gives the color of the theme or file that the visitor started with.
- Fixed: the brand builder no longer warns about warning messages on a light page background. It holds buttons and messages to the contrast that the build itself gives them.
- Fixed: a brand whose palette states an accent color with almost no hue, such as a slate, has accent buttons in that color. Before, the color was dropped. The theme Android is one of them.
- Fixed: the box "Dividing lines" of the brand builder shows the color of the lines, also for a brand whose cards have no border.
- Fixed: a Delete button in a stated error color keeps that color under the pointer and while pressed, a little darker, where it jumped to another red.

## 0.36.1 - 2026-12-29

- Fixed: a press inside a frame of the page (an embedded page, a map, a video) now closes an open popup: color picker, date pickers, select, lists with a text field, menus, popover, column chooser, floating button group and navigation bars.
- Fixed: in the brand builder, a press on the samples or on the page around the builder closes the color popup.
- Fixed: `cf-color-picker` keeps its hue when the page writes back the color that the picker shows. In the brand builder, a color no longer changes its hue when it is dragged through gray or black.
- Fixed: a brand whose main color is a gray, black or white gets plain grays. Before, its page backgrounds, lines and text had a pink tint.

## 0.36.0 - 2026-12-29

- Changed: there is one icon set, and the icons follow the brand. Their line thickness follows `shape.lines`, and their line ends and corners follow `shape.corners`. The setting `type.iconStyle` is removed. To upgrade: delete `type.iconStyle` from the brand file; set `shape.lines` and `shape.corners` to change how the icons are drawn.
- Changed: the menu of the project pages says "Big demo app" and "Small demo app", and the two pages are at `/oss/confection/big-demo-app` and `/oss/confection/small-demo-app`.
- Internal: the metrics step keeps the recorded Scorecard score when the Scorecard service fails.

## 0.35.9 - 2026-12-29

- Added: the brand builder shows every color that confection makes from the brand's colors, lets each be replaced, marks the replaced ones, and warns when one makes text hard to read.
- Changed: the brand builder asks four questions, one step at a time, in plain words: colors, fonts, shape, download.
- Fixed: the brand builder offered fonts that the build refused, named the default twice in its lists, and stopped drawing the samples after one wrong setting.
- Fixed: the samples of the brand builder did not show a change of lines or shadows.

## 0.35.8 - 2026-12-29

- Changed: The project page and the README say first what confection is, and describe the two demo apps as realistic apps built with its components.

## 0.35.7 - 2026-12-29

- Fixed: A media player that is taken off the page stops loading its file and frees its memory. When it comes back, it stands at the same time.

## 0.35.6 - 2026-12-29

- Fixed: The website shows the new how-to-use guide with a choice of the build target.

## 0.35.5 - 2026-12-29

- Added: The how-to-use page shows how several apps in different frameworks share one library built from one brand file.
- Changed: The how-to-use page shows only the steps of the build target you choose.

## 0.35.4 - 2026-12-29

- Added: The brand builder takes 1 to 8 colors, each with its purpose, and explains the ways to make a second one.
- Added: The setting `color.harmonySide` chooses the way around the color wheel.
- Changed: The brand builder shows samples, a preview app and the brand file in three tabs, and asks before changes are lost.
- Changed: The color that `color.harmony` makes is used by accent buttons, and by gradients and stripes. To keep the main color there, remove `color.harmony`.
- Changed: The settings of the brand builder stand in five tabs, with an explanation of each choice.
- Changed: The framework logos on the project page pause while they are held or scrolled, and start at another place on each load.
- Internal: Vite and the React plugin of the trial applications are updated, and the faulty Stencil 4.45.8 is skipped.

## 0.35.3 - 2026-12-28

- Fixed: A screen reader says who wrote each message of a chat.

## 0.35.2 - 2026-12-28

- Added: The library works in Ember 7, from `design-system/ember`.
- Added: The library works in SolidJS 1.9, from `design-system/solid`.
- Changed: The brand builder opens with the main brand colors, and shows the full set on a click.
- Internal: The trial applications use versions of their packages without known vulnerabilities.

## 0.35.1 - 2026-12-28

- Added: The library works in Astro. Add the integration from `design-system/astro`, and take the components from `design-system/astro/components`. They are drawn on the server, so pages show them without waiting for a script.
- Changed: On the project page, each supported framework links to its home page.
- Changed: The brand builder shows each color once, with its name, its code and what the library uses it for. The other shades are in a fold below.

## 0.35.0 - 2026-12-28

- Added: a table or a list that is longer than a sheet goes on on the next sheet of `document-canvas`, and the table shows its header row again there.
- Added: An option of `cf-select` can name a font, and its label is drawn in that font.
- Changed: confection is under the Apache License 2.0. Every version up to 0.34.1 keeps the MIT license. A library that you build holds the file `NOTICE` beside `LICENSE`.
- Changed: A black, gray or white main brand color no longer gets the name of a hue, such as pink. To upgrade: when your brand file starts from such a color and your own styles use its family by name, such as `--cf-color-brand-pink`, use the new name, `--cf-color-brand-charcoal`, or give the color a name in the brand file.
- Fixed: `document-canvas` breaks its pages at the same place on a narrow screen as on a wide one.
- Internal: The sound test no longer fails now and then in WebKit.
- Internal: The project page shows the supported and planned frameworks.
- Internal: The brand builder shows the palette, the fonts, and sample boxes and lines above the sample application.

## 0.34.1 - 2026-12-28

- Added: `color-picker`, a field for a color, with an area, sliders, and colors to choose from.
- Added: A brand builder on the website: change every setting of a brand file, see sample components change, and download the file.

## 0.34.0 - 2026-12-28

- Added: `document-canvas` shows content as sheets of paper, with a header, a footer and page numbers on each, and splits it into pages by itself.
- Added: `loading-overlay` blocks and veils content while it loads again or is saved, and gives the focus back at the end.
- Added: `splitter` gives a page two panes that the user resizes.
- Added: a double click on the divider of `split-panel-screen` switches between the smallest size and the one before.
- Added: `chat` and `chat-message` show a conversation, stay at the newest message, and say whether a message was sent.
- Added: `toolbar` holds buttons, groups of buttons and fields in one bar, and moves the buttons that do not fit into a menu.
- Changed: `diagram-canvas` is in the group Canvases, with `document-canvas`.
- Changed: `button-group` has no `toolbar` setting any more. To upgrade: put the buttons in a `toolbar` in place of `<button-group toolbar>`.
- Fixed: `media-player` shows the length of a video or sound that the browser loaded before the player started, as on a page from a server.

## 0.33.0 - 2026-12-28

- Added: horizontal and stacked bars take reference lines and values as labels, and an area chart with several series takes an end of its value axis with `max`.
- Added: `defineCallout` defines a type of callout of your own, with a color, an icon, a title and a fill, for use by name.
- Added: `callout` has the types `warning`, `error`, `restricted` and `insight`, and the settings `color`, `icon`, `strong` and `live`.
- Added: a drill-down holds all its levels, each as a block with `data-level` and `data-title`, and shows the right one by itself. `data-filter` ties a block to a filter.
- Changed: `column-chart`, `horizontal-bar-chart`, `grouped-bar-chart`, `stacked-bar-chart` and `stacked-column-chart` are settings of `bar-chart`. To upgrade: write `<cf-bar-chart>` for a column chart, add `orientation="horizontal" sort="value"` for a horizontal chart, keep `series` for a grouped chart, add `stacked` for stacked columns, and add `stacked orientation="horizontal" sort="value"` for stacked bars. Write `sort="value"` in place of `sort="total"`.
- Changed: `multi-series-line-chart` is part of `line-chart`. To upgrade: rename the tag. More than 4 series are drawn as small charts; `layout="single"` keeps them in one.
- Changed: the setting `area` of `line-chart` is gone. To upgrade: use `<cf-area-chart>`.
- Changed: `stacked-area-chart` is part of `area-chart`, which stacks its series when it has more than one. To upgrade: rename the tag.
- Changed: `donut-chart` is part of `pie-chart`. To upgrade: write `<cf-pie-chart donut>`.
- Changed: `percent-sparkline` is part of `sparkline`. To upgrade: write `<cf-sparkline format="percent" min="0" max="100">`.
- Changed: `error-callout`, `warning-callout`, `success-callout`, `restricted-access-notice` and `key-insight-box` are types of `callout`. To upgrade: write `cf-callout variant="error"`, `"warning"`, `"success"`, `"restricted"` or `"insight"`. Put the entries of `errors` as a list of links in the content; put `live` on a success callout that appears after an action; put the statement, the policy link and the contact of a restricted access notice in the content, and its `label` in `heading`; use `confidential-label` in place of its forms `marker` and `document`; put the figure and the source of a key insight in the content, as `stat-block` and `source-reference-line`.
- Changed: the texts `toAskForAccess`, `readWhoCanGetAccess`, `questionsTo` and `export` are gone, because no component shows them, and `keyFinding` is new. To upgrade: take the four keys out of your own `defineLanguage` calls, if you have them there.
- Fixed: the line from a note to its mark no longer crosses the value of a bar.
- Fixed: a page rendered on a server no longer reports an error from a button group after the page is finished.
- Fixed: figures and headings in Bodoni Moda are easy to read at small sizes, and the font downloads faster.

## 0.32.0 - 2026-12-28

- Changed: `chart-card` is now `chart-layout` and draws no frame, so a chart with its title and conclusion fits in any container. To upgrade: write `<cf-card><cf-chart-layout ...></cf-chart-layout></cf-card>` in place of `<cf-chart-card ...>`, and use the part `base` in place of `card`.
- Changed: a `card` fills the height of its place, so cards in one row are equally tall.
- Changed: `selectable-table` is part of `data-table`. To upgrade: write `<cf-data-table selectable item-name="projects">` in place of `<cf-selectable-table item-name="projects">`.
- Changed: `numeric-cell`, `table-caption` and `table-totals-row` are no items of their own, and are described on the page of `table`. Their classes stay the same.
- Fixed: the caption of a compact table lines up with the first column.

## 0.31.0 - 2026-12-28

- Changed: `cf-disclosure` is called `cf-details`. Its settings, slot, events and parts are the same. To upgrade: write `<cf-details>` in place of `<cf-disclosure>`.
- Changed: `chart-data-table` is no item of its own. To upgrade: for a table under a chart from elsewhere, use the classes of `chart-with-table-fallback`. Charts of the library need no change.
- Internal: the tests make no sound.
- Internal: a test of the media player no longer fails now and then in Firefox.

## 0.30.0 - 2026-12-28

- Added: two more themes to try on the project page, Gazette and Lagoon.
- Changed: the phase tag is a tag with the new setting `solid`. To upgrade: write `<cf-tag solid label="Beta"></cf-tag>` in place of `<span class="cf-phase-tag cf-phase-tag--beta">Beta</span>`, and add `variant="brand"` for alpha and pilot.
- Fixed: the theme cards on the project page line up.
- Fixed: two boxes of a diagram that is aligned to the center no longer lie on top of each other.

## 0.29.2 - 2026-12-28

- Internal: the screen reader test no longer lists a removed component.
- Internal: the media player listens to keys on the component, as SonarQube asks.
- Internal: a test of the multi-step form no longer fails now and then.

## 0.29.1 - 2026-12-28

- Changed: A code block takes the focus of the Tab key only while a line of it does not fit.
- Changed: In `plain-text` the part `base`, and in `code-block` the part `pre`, is the box around the `pre` element.
- Fixed: A screen reader names the choice of month and year in the calendar.
- Fixed: A screen reader says the name and the detail of a diagram group, and the name of plain text and of a code block.

## 0.29.0 - 2026-12-28

- Added: `media-player` for video, sound and virtual tours: three sets of controls, captions, chapters, sizes, speeds, a playlist, a transcript, picture in picture and full screen.
- Changed: `video-embed` is gone. To upgrade: use `media-player` with the same `heading`, `description`, `duration`, `ratio` and `transcript`, and put the `iframe` between its tags as before. A `video` element goes away: give its address in `src`.
- Changed: a language of your own needs 16 new texts for the player, from `back10` to `volume`.
- Fixed: The arrow keys work in the menubar, a button with `formnovalidate` sends the form without a check, and the focus goes back to the button that opened a popover, a menu or a tour, when the components are loaded one by one or as the standalone library.
- Fixed: A form no longer takes the focus out of a field when the person types the correction right after sending it.

## 0.28.0 - 2026-12-28

- Added: `cf-alluvial-chart`, which shows how amounts flow from one stage to the next.
- Added: `cf-aspect-ratio`, a box that keeps its shape at every width.
- Added: `ratio` on `cf-video-embed`.
- Added: `cf-lightbox`, which opens a picture, a video, a map, a chart or a set of them large over the page.
- Added: `size="full"` on `cf-modal-dialog`, and `autofocus` for the element that gets the focus first.
- Changed: the texts `alluvialChart`, `flow`, `shareOfSource` and `unitFlow` are new in the languages. To upgrade: add them to a language of your own.
- Changed: `ratio` of `cf-image` takes any two numbers, such as `5x2`. To upgrade: the classes `cf-image--4x3`, `cf-image--3x2`, `cf-image--1x1` and `cf-image--21x9` are gone. A page that uses them without the tag sets `aspect-ratio` on `cf-image__frame`.
- Changed: `cf-image-gallery` opens its pictures in `cf-lightbox`, with zoom, full screen and swipe. To upgrade: the parts `dialog`, `picture`, `previous-button`, `next-button` and `icon` of the gallery are now parts of the lightbox in it.
- Changed: the texts `zoomIn`, `zoomOut`, `fullScreen` and `exitFullScreen` are new in the languages. To upgrade: add them to a language of your own.
- Fixed: a second Enter in a multi-step form no longer reloads the page.

## 0.27.0 - 2026-12-28

- Added: `cf-date-picker` has the setting `autocomplete`. `bday` is for a date of birth.
- Added: `cf-date-range-picker` has `presets`, the ready ranges to offer, and `preset`, the one that is chosen.
- Added: `cf-form` checks the answers of a form, shows and hides fields by other answers, and lists what to fix.
- Added: `getProblem()` on the fields, and `showProblems()` on `cf-address-entry`, `cf-date-range-picker`, `cf-date-time-picker` and `cf-time-range-picker`.
- Added: a step of `cf-multi-step-form` with a `cf-form` in it checks its answers before it goes on.
- Added: `cf-filter-bar` has `table`, the table that it filters and counts by itself.
- Added: `cf-data-table` and `cf-selectable-table` have `filters`, which rows to show.
- Added: the fields of `cf-filter-bar` are a `search` landmark.
- Added: `cf-button` and `cf-confirmation-dialog` have the variant `destructive`, and the tokens `color.action.destructive` hold its colors.
- Added: `cf-slider` has the setting `range`, for a lowest and a highest number on one track.
- Added: `cf-dropdown-menu` has the settings `icon-start` and `show`.
- Added: `cf-skeleton` holds the place of content that is loading, with one shape or a ready layout.
- Added: `cf-empty-state` has the settings `kind`, for a search that found nothing and for content that failed to load, `page`, and `suggestions`.
- Added: `cf-status` shows a state as text, a dot or a pill, and announces a change.
- Added: the examples "Contact card", "Summary card" and "Status card", to copy into a page.
- Added: the examples "Agenda slide", "Content slide", "Metrics slide", "Quote slide", "Chart slide", "Table slide", "Appendix slide" and "Architecture slide", to copy into a page.
- Changed: in the component browser the cell grid is under Layout primitives and the marker under Data display. To upgrade: nothing, the tags and the classes are the same.
- Changed: `cf-date-input` is removed. To upgrade: use `cf-date-picker` with the same `label`, `name`, `value`, `min`, `max` and `autocomplete`. The value and what the form sends stay the same, such as `2026-10-30`.
- Changed: `cf-date-picker` and `cf-date-range-picker` read a date in any common form, write it in the format of the page when the field is left, and show it in words below the label.
- Changed: `cf-period-picker` and `cf-period-selection` are removed. To upgrade: use `cf-date-range-picker` with `presets`. `preset` takes the same names, `custom` is now an empty `preset`, and the names in the form stay `<name>-start` and `<name>-end`. Listen to `change` in place of `cf-period-change`, and read `start`, `end` and `preset` from the element.
- Changed: the texts `applyPeriod`, `brandFiscalYearStarts`, `customRange`, `endAfterToday`, `fiscalYearStarts`, `fixProblemsBeforePeriod`, `forExample`, `reportingPeriod` and `startAfterEnd` are removed from the languages, and `commonRanges` is new. To upgrade: take the old ones out of a language of your own, and add the new one.
- Changed: `cf-error-summary` is removed. To upgrade: put `cf-form` around the fields and give it `rules`. Give it `errors`, by the name of the field, for problems that a server found.
- Changed: the page of the filter bar explains what the bar adds and how to connect it.
- Changed: `cf-filtering-and-search` is removed. To upgrade: use `cf-filter-bar`. Put a `cf-text-input` with `type="search"` in its slot `search`, the filters in its default slot, and the results after the bar. In place of `applied`, `count-text`, `cf-search-change`, `cf-filter-remove` and `cf-clear-all`, give the bar `table`, or listen to `cf-filters-change` and set `count` and `total`.
- Changed: the text `closeFilters` is removed from the languages. To upgrade: take it out of a language of your own.
- Changed: the classes `cf-destructive-confirmation__list`, `__row` and `__name` are removed. To upgrade: use `cf-confirmation-dialog` with `variant="destructive"`, and a list of your own around the buttons that open it.
- Changed: `cf-range-slider` is removed. To upgrade: write `<cf-slider range>` in place of `<cf-range-slider>`. Every other setting, event and part keeps its name.
- Changed: `cf-menu-button` is removed. To upgrade: use `<cf-dropdown-menu icon-start="menu">` in place of `<cf-menu-button>`, and `icon-start` in place of `leading-icon`.
- Changed: the setting `icon-only` of `cf-dropdown-menu` and `cf-column-chooser` is removed. To upgrade: write `show="icon"`.
- Changed: `cf-skeleton-loader` is removed. To upgrade: use `cf-skeleton`, with `shape` in place of `preset` (`table-rows` is `row`), and set `loaded` when the content is there in place of removing `loading`.
- Changed: `cf-loading-state` is removed. To upgrade: use `cf-skeleton` with `shape="card" count="3"` for `cards`, `row` for `table`, and `card` for `detail`, and set `loaded` when the content is there.
- Changed: the classes `cf-skeleton-shape` and `cf-skeleton-shape--...` are removed. To upgrade: use `<cf-skeleton shape="text">`, `title`, `circle` or `box`, with `width` and `height`.
- Changed: `cf-no-results-state` is removed. To upgrade: use `<cf-empty-state kind="no-results" bordered>`. The other settings and the event `clear` stay.
- Changed: `cf-error-state` is removed. To upgrade: use `<cf-empty-state kind="error" bordered>`, or `kind="error" page` in place of `variant="page"`, and set `status-href` for the link to the status of the service. The other settings and the event `retry` stay.
- Changed: `cf-status-indicator` is removed. To upgrade: use `<cf-status>` and rename the setting `status` to `state`.
- Changed: `cf-status-dot` is removed. To upgrade: use `<cf-status form="dot">`. The settings `label`, `tone` and `detail` stay.
- Changed: the class `cf-status-pill` is removed. To upgrade: use `<cf-status form="pill" tone="success" label="Healthy"></cf-status>`, also in the cells of a table.
- Changed: the class `cf-badge` is replaced by the tag `cf-badge`. To upgrade: use `<cf-badge label="Beta" tone="brand"></cf-badge>`, and `solid` in place of `cf-badge--solid`.
- Changed: `cf-count-pill` is removed. To upgrade: use `<cf-badge count="47" counts="open findings">`, with a plain number in `count`. The badge writes "99+" itself. For the look of `tone="error"`, add `solid`.
- Changed: `cf-draft-marker` is removed. To upgrade: use `<cf-tag label="Draft">` with a line of text, as the example "Draft marker" shows.
- Changed: `cf-contact-card` is removed. To upgrade: use `<cf-card>` with a `<cf-key-value-list>` in it, and write the address and the number as links.
- Changed: `cf-summary-card` is removed. To upgrade: use `<cf-card>` with a `<cf-key-value-list>` in it. `link-text` becomes `cue` of the card, and the whole card is the link. For a card that loads, set `skeleton="cascade"` on the card.
- Changed: `cf-status-card` is removed. To upgrade: use `<cf-card>` with a `<cf-status form="pill">`, and a `<cf-freshness-timestamp slot="footer">` for the time of the check.
- Changed: tables, lists and cards inside `cf-slide-frame` have larger text, for a slide. To upgrade: nothing to do.
- Changed: `cf-agenda-slide` is removed. To upgrade: put the `cf-agenda-item` rows in an `<ol class="cf-ordered-list cf-ordered-list--plain">` in the body of a `cf-slide-frame`, and the decision in a `cf-inset-text`.
- Changed: `cf-content-slide` and `cf-chart-slide` are removed. To upgrade: use `<cf-unordered-list spaced>` or the chart in the body of a `cf-slide-frame`, and `cf-inset-text` for the key point or the annotation.
- Changed: `cf-metric-slide` is removed. To upgrade: use `cf-grid` with a `<cf-card variant="subtle">` around each `cf-big-number-block`.
- Changed: `cf-quote-slide` is removed. To upgrade: use `cf-slide-frame__header--centered` with a title in the display size, or with a `<cf-pull-quote>`.
- Changed: `cf-table-slide` and `cf-appendix-slide` are removed. To upgrade: use `<cf-table>`, or `<cf-key-value-list>` for terms, in the body of a `cf-slide-frame`.
- Changed: `cf-architecture-diagram-slide` is removed. To upgrade: put the `<cf-diagram-canvas>` and an `<cf-ordered-list>` of the steps in the body of a `cf-slide-frame`.
- Fixed: Enter in a step of `cf-multi-step-form` no longer sends a form inside the step as well.
- Fixed: `cf-confirmation-dialog` puts the focus on "Cancel" also when the page starts with the dialog open, and other elements wait for a part that is still loading before they move the focus to it.
- Internal: the sample app of the website shows the routes between its hubs again.
- Internal: the library tests of a pull request run on two machines.
- Internal: the test of the time limit in `retry.mts` no longer fails on a busy machine.

## 0.26.0 - 2026-12-28

- Added: The brand file sets how dates, times and numbers are written, with `formats`: a preset such as `uk` or `canada-en`, and single values. A page or a component differs with `data-formats`, and `formatsOf` reads the formats of an element.
- Changed: `fiscal.startMonth` of the brand file is now `formats.fiscalYearStart`. To upgrade: write `"formats": { "fiscalYearStart": "July" }` in place of `"fiscal": { "startMonth": "July" }`.
- Changed: The `value` of `cf-number-input` is the plain number, such as `1250.5`, and no longer the text as it was typed. To upgrade: remove code that takes the marks out of the value.
- Added: Charts write the currency of the brand file or the page.
- Added: Date fields read the name of a month, such as `30 Oct 2026`.
- Fixed: Date, time and number fields are written again when the language of the page changes.

## 0.25.1 - 2026-12-28

- Changed: `cf-clock-face` has a new design with large digits, a pale dial with marks, and a thin hand.

## 0.25.0 - 2026-12-28

- Added: `character-count` and `over-limit` of `cf-text-input` and `cf-textarea`.
- Changed: `cf-character-count` is gone, and `character-count` of `cf-textarea` takes a word. To upgrade: put `maxlength` and `character-count="always"` on the field itself, and in code `characterCount: 'always'` in place of `true`.
- Changed: a text over `maxlength` stays in the field and shows an error. To upgrade: set `over-limit="stop"` where the text must be cut off, as the browser did.

## 0.24.3 - 2026-12-28

- Added: the title of a month in `cf-calendar`, and in every picker with a calendar, opens a choice of months and years.
- Changed: `cf-calendar` shows today and its arrows in the brand color.

## 0.24.2 - 2026-12-28

- Added: `cf-form-layout`, columns for the fields of a form, always in order.
- Added: `columns` and `field-columns` of `cf-address-entry`.
- Changed: `cf-address-entry` shows city, state and ZIP code on one line where there is room. To upgrade: for one field on each line, as before, set `columns="1"`.

## 0.24.1 - 2026-12-28

- Internal: the guide has a table of contents and two paths, for a new project and for one that exists.

## 0.24.0 - 2026-12-28

- Added: the example "Emails", with four whole emails as plain HTML.
- Added: `cf-visually-hidden-text--inbox`, the line that an inbox shows beside the subject of an email.
- Changed: the items `email-header-band`, `email-footer-with-legal-text`, `unsubscribe-line` and `email-preheader` are gone. To upgrade: make the email with `renderEmail` of `confection/email`, which writes the header, the footer, the line to unsubscribe and the line for the inbox, or copy the HTML of the example "Emails". For `cf-email-preheader` use `cf-visually-hidden-text--inbox`.

## 0.23.0 - 2026-12-28

- Added: a signature block for signatures by hand, with a typed name, and online.
- Changed: the classes `cf-signature-block__signer`, `__office` and `--approval` are gone. To upgrade: write `<cf-signature-block closing="Sincerely,">` with a `<cf-signature-block-signer name="..." job-title="..." organization="...">` for each person. The approval look is the setting `lines`.

## 0.22.0 - 2026-12-28

- Added: text columns, a layout for text that runs from one column to the next.
- Added: an example of a newsletter.
- Changed: `two-column-document` is gone. To upgrade: use `cf-text-columns` for the columns, `cf-text-columns--ruled` for the line between them, `cf-text-columns__across` for a block over all columns, and `cf-heading` and `cf-divider` for the masthead. The example "Newsletter" shows a whole page.
- Changed: the address block, the citation reference, the table of contents and the recommendation block are in other groups of the documentation. Nothing to upgrade.

## 0.21.0 - 2026-12-28

- Added: a section that numbers itself, at any depth, with digits, letters or roman numerals.
- Added: a link that shows the number or the heading of a section of the page.
- Changed: the table of contents takes its entries from the sections of the page. To upgrade: use `<cf-table-of-contents>` with `<cf-section>` elements. A table written by hand with the classes `cf-table-of-contents__*` still works.
- Changed: `section-number`, `report-section` and `appendix-section` are gone. To upgrade: use `<cf-section heading="...">`, which writes the number itself. An appendix is `<cf-section numbering="letters" number-label="Appendix" heading="...">`, and a line below the heading is the setting `ruled`. Write a conclusion as `cf-lead-paragraph` and a source as `cf-caption-text`.

## 0.20.0 - 2026-12-28

- Added: a sequence diagram that draws itself from its participants and messages.
- Added: the shape `note` of the diagram node.
- Changed: the diagram legend is a component with one item for each symbol. To upgrade: replace the element with the class `cf-diagram-legend` by `<cf-diagram-legend label="Legend">` with a `<cf-diagram-legend-item>` for each entry.
- Changed: `sequence-diagram-canvas` and `annotation-note` are gone. To upgrade: use `<cf-sequence-diagram>` with nodes and connectors, and `<cf-diagram-node shape="note">`.
- Fixed: the fold of a wide document node.

## 0.19.1 - 2026-12-28

- Added: examples of a system with partners, a supply chain and an ownership chart.
- Fixed: the labels of connectors that meet no longer cover each other.
- Fixed: a node that several others lead to lies between them.

## 0.19.0 - 2026-12-28

- Added: `cf-diagram-canvas` places the nodes of a diagram by itself, from the connectors between them, with the settings `label`, `direction`, `align` and `lanes`.
- Added: `cf-diagram-group` frames the nodes that belong together, with the settings `label`, `detail`, `border` and `color`.
- Changed: the network diagram, process flow, swimlane and org chart canvases, the boundary, the nested container, the swimlane and the architecture sheet are removed. To upgrade: write the nodes and connectors of a drawing in `<cf-diagram-canvas>`. An organization has `direction="down"`, and a process with lanes has `lanes` and one `cf-diagram-group` for each lane. A boundary is a `cf-diagram-group` with `border="dashed"`, and a nested container one with the default border. The architecture sheet is an example to copy.

## 0.18.1 - 2026-12-28

- Internal: the speed test of the connector runs alone, with the same limit.

## 0.18.0 - 2026-12-28

- Added: `cf-diagram-node` is one thing in a diagram, with the settings `label`, `detail`, `shape`, `icon`, `color`, `emphasis`, `status`, `status-text`, `badge` and `retired`, and a slot for a logo.
- Changed: the service, process, actor, document, queue, data store, decision, start and end, and external system nodes, the corner badge and the retired marker are removed. To upgrade: write `<cf-diagram-node label="...">`. A start or end has `shape="pill"`, a decision `shape="diamond"`, a data store `shape="cylinder"`, a queue `shape="tube"`, a document `shape="document"`, a person `icon="person"`, a group of people `shape="stack"`, and an external system `emphasis="quiet"` with `icon="external"`. The text of a corner badge is `badge`, and a retired thing has `retired`.

## 0.17.0 - 2026-12-28

- Added: `cf-connector` joins two elements by their ids and finds its path around the others, with the settings `line`, `arrows`, `state`, `color`, `label`, `step`, `from-side` and `to-side`.
- Changed: the data flow, event, dependency, bidirectional and unavailable connectors, the edge label and the step badge are removed. To upgrade: write `<cf-connector from="..." to="...">`. An event has `line="dashed"`, a dependency `line="dotted"`, a bidirectional connector `arrows="both"`, and an unavailable one `state="closed"` or `state="broken"`. The text of an edge label is `label`, and the number of a step badge is `step`. In a drawing made by hand, use the classes `cf-connector`, `cf-connector--dashed`, `cf-connector--dotted`, `cf-connector__line`, `cf-connector__arrowhead`, `cf-connector__label`, `cf-connector__step-circle` and `cf-connector__step-number`.
- Fixed: a build with `obfuscate` failed on a class with a private constructor.

## 0.16.2 - 2026-12-27

- Added: `cf-plain-text` shows text with its spaces and line breaks, with the settings `wrap`, `bordered` and `label`.

## 0.16.1 - 2026-12-27

- Changed: `bare` on `cf-code-block` takes the frame away as well as the header, and the copy button lies over the top corner of the code.

## 0.16.0 - 2026-12-27

- Changed: a card with `href` is a link as a whole, and `cf-link-card` is removed. To upgrade: write `cf-card` for `cf-link-card`. The settings `href`, `external`, `cue`, `heading`, `heading-level`, `eyebrow` and `variant` are the same. The classes that start with `cf-link-card` are now `cf-card--link`, `cf-card__link`, `cf-card__cue`, `cf-card__cue-icon` and `cf-card__new-tab-icon`.
- Added: a button or link with a click of its own works inside a card that is a link.

## 0.15.0 - 2026-12-27

- Changed: the skip link is `<cf-link variant="skip">`, and the classes `cf-skip-link` and `cf-skip-link--visible` are removed. To upgrade: write `<cf-link variant="skip"></cf-link>` for `<a class="cf-skip-link" href="#main">Skip to main content</a>`. Keep `href` and the text only if the link goes to something other than the `main` element. Remove the link where the page uses `cf-app-shell`, which brings its own.

## 0.14.0 - 2026-12-27

- Changed: `cf-button-group` keeps a choice with `selection="single"` or `selection="multiple"`, and `cf-segmented-control` and `cf-segmented-control-option` are removed. To upgrade: write `<cf-button-group selection="single">` for `<cf-segmented-control>`, `selection="multiple"` for `multiple`, and a `<cf-button value="...">` for each option, also for those in `options`. `icon` on an option is `icon-start` on the button, and `size` goes on each button. `label`, `name`, `value`, `values`, `disabled` and `full-width` stay on the group, as do the events `input` and `change`. The parts `container`, `segment` and `label` are now the part `group` of the group and `button` of each button.
- Added: `full-width` on `cf-button-group`.

## 0.13.9 - 2026-12-27

- Internal: coverage has a floor of 90 percent, and the number of tests is no longer recorded.

## 0.13.8 - 2026-12-27

- Internal: the parcel app on the website shows no unfinished parts while a screen loads.

## 0.13.7 - 2026-12-27

- Fixed: in a narrow box, the number of a gauge covered the arc and a label left the box.

## 0.13.6 - 2026-12-27

- Internal: the demos on the website open each theme in dark or light, whichever suits it.

## 0.13.5 - 2026-12-27

- Internal: the guide speaks of your app instead of a made-up one.

## 0.13.4 - 2026-12-27

- Added: the font Open Sans.
- Fixed: a brand file that stated the same color twice in `color.palette`, such as `primary` and `error`, stopped the build.
- Internal: the website shows a seventh theme, Nebular.

## 0.13.3 - 2026-12-27

- Internal: the website shows a sixth theme, Material.

## 0.13.2 - 2026-12-27

- Added: the font Roboto.
- Changed: the themes Android and iOS look like the systems they are named after.
- Fixed: a nearly gray `accent`, `success`, `warning`, `error` or `info` color in `color.palette` stopped the build.
- Internal: the checks of the 18 font families stand in one place.

## 0.13.1 - 2026-12-27

- Added: `color.palette` in the brand file, with the exact colors of the light and the dark theme. It works alone, or together with a few brand colors. What it leaves out is made from what it states.
- Added: the tokens `border.width.edge`, `color.border.container`, `color.control.track`, `color.control.thumb` and the `edge` color of each status.
- Changed: with corners of 12 or more, menus mark the selected item with a round shape in place of a bar, and callouts have an even border.
- Changed: with fine lines, a switch that is off has a filled track. The chosen tab has the main color.
- Changed: the gold of the charts is a little darker, so it shows on a tinted page.

## 0.13.0 - 2026-12-27

- Added: `color.blend` in the brand file, with `none`, `gradient` or `stripes`. The brand line and the main button follow it.
- Added: `metaLinks` on the page footer block and `label` on the site identifier.
- Added: the tokens `radius.action` for buttons and `radius.overlay` for dialogs.
- Changed: the brand file has no settings for single parts. To upgrade: replace `signature` and `color.roles.primaryAction: gradient` with `color.blend`. Remove `shape.containers`, `shape.badges` and `shape.shadowColor`. Remove `brandSurface`, `darkCanvas`, `primaryAction`, `accentAction` and `gradientEnd` from `color.roles`. The look follows from `shape.corners`, `color.ink` and the brand colors.
- Changed: a brand file without `color.blend` has no line of several colors in its headers and footers. To upgrade: set `color.blend: gradient` to have one.
- Changed: `brand.footerLink`, `terms.identifier` and `place` left the brand file. To upgrade: set `metaLinks` on the page footer block, `label` on the site identifier, and `values` on the address entry. The tag of the site identifier always ends in `-site-identifier`.
- Changed: settings that had no effect are refused. To upgrade: remove `color.officialCell`, `color.chart`, `title`, `role` and `summary` of `color.brand[]`, `type.site`, `type.host`, `brand.site` and `compat`.

## 0.12.3 - 2026-12-27

- Internal: the website calls its sample looks themes.

## 0.12.2 - 2026-12-27

- Internal: on the demo pages of the website, every brand is loaded before it is chosen.

## 0.12.1 - 2026-12-27

- Fixed: the incident notice, the error page and the status page choose their columns by their own width, so nothing runs out of the box in a narrow column.

## 0.12.0 - 2026-12-27

- Changed: `cf-floating-button-group` takes the place of `cf-floating-action-button` and `cf-speed-dial`. To upgrade: write `<cf-floating-action-button icon="plus" label="Add a project">` as `<cf-floating-button-group label="Add a project"><cf-button size="lg" show="icon" icon-start="plus" label="Add a project"></cf-button></cf-floating-button-group>`, without `show="icon"` where `extended` was set. Write `<cf-speed-dial>` as `<cf-floating-button-group collapsible>` with a `cf-button` for each entry of `items`, and listen for `click` on each button in place of `cf-select`.
- Added: floating buttons can be in any corner of the window or of one element, in a row or a column.

## 0.11.1 - 2026-12-27

- Internal: a failed SonarQube check stops a merge.

## 0.11.0 - 2026-12-27

- Changed: `cf-combo-button` takes the place of `cf-split-button` and `cf-export-button`. To upgrade: rename `cf-split-button` to `cf-combo-button`. Write `<cf-export-button>` as `<cf-combo-button menu-only label="Export" icon-start="download" variant="secondary">` with the formats in `items`, such as `{ label: 'CSV (.csv)', value: 'csv' }`, and listen for `cf-select` (`detail.value`) in place of `cf-export` (`detail.format`). With one format, use `cf-button`.
- Added: the menu of the combo button has headings, submenus, keys and items to check, as the dropdown menu has.
- Added: `loading-label` of the combo button says what it is busy with.

## 0.10.0 - 2026-12-27

- Added: `cf-print-this-page` has `show`, `icon-start`, `variant` and `size`.
- Changed: `cf-print-this-page` is made of `cf-button`. To upgrade: the parts `icon` and `label` and the class `cf-print-this-page` are gone; use the settings, or put `cf-button` classes on a plain button.

## 0.9.0 - 2026-12-27

- Added: `cf-button` copies text to the clipboard, with `copy-value` or `copy-from`, the method `copy()`, and the events `cf-copy` and `cf-copy-error`.
- Changed: `cf-copy-to-clipboard` is removed. To upgrade: use `<cf-button variant="secondary" copy-value="..." label="...">`. `target` is now `copy-from`, `icon-only` is `show="icon"`, and `state` is `copy-state`. `duration` is gone: the result always shows for two seconds. For `inline`, see the example "Value to copy".
- Changed: the part `status` of `cf-code-block` is removed, because the copy button announces the result. To upgrade: remove styles for `::part(status)`.
- Fixed: the copy button of a code block says "Could not copy" when the browser refuses. It said nothing.

## 0.8.0 - 2026-12-27

- Added: `cf-button` has `show`, with the values `both`, `icon` and `label`, and the settings `toggle`, `pressed`, `badge`, `dot`, `badge-label`, `no-tooltip` and `tooltip-placement`.
- Changed: `cf-icon-button` is removed, and `cf-button` no longer shows only its icon because it has a `label` and no text. To upgrade: replace `<cf-icon-button icon="bell" label="Watch">` with `<cf-button show="icon" variant="secondary" icon-start="bell" label="Watch">`, and add `show="icon"` to a `cf-button` that has an icon, a `label` and no text. A `label` without text between the tags is now the text of the button.
- Internal: the build writes `src/components.d.ts` again.

## 0.7.0 - 2026-12-27

- Changed: the decision request, document title block, executive summary, findings summary, letter document, memo document, one-pager, policy document and revision history table are examples, not components. To upgrade: replace the HTML with that of the example of the same name, in the group "Examples" of the component browser.
- Fixed: two paragraphs in a stack or on a document page had twice the space between them.

## 0.6.1 - 2026-12-27

- Internal: a slow npm no longer stops the releases after it.

## 0.6.0 - 2026-12-27

- Added: a group "Examples" in the component browser, with whole layouts to copy.
- Changed: the letterhead is an example, not a component. To upgrade: replace its element with the HTML of the example "Letterhead", which uses the cluster, the address block and the divider.

## 0.5.6 - 2026-12-27

- Internal: a component test no longer runs out of time on a busy machine.

## 0.5.5 - 2026-12-27

- Fixed: In the component browser, "Open canvas in new tab" has the same space beside it as the first icon of the toolbar, and no longer lies under the handle for the width.

## 0.5.4 - 2026-12-27

- Internal: A pull request is tested on several machines at once, and no test runs twice.

## 0.5.3 - 2026-12-27

- Added: the component browser shows all code formatted, in a panel below the sample, in the code colors of your brand. The code follows every setting you change.

## 0.5.2 - 2026-12-27

- Internal: three paragraphs of the website pages are shorter, so the website takes the pages again.

## 0.5.1 - 2026-12-27

- Internal: the website shows two more sample brands, Android and iOS, with brand files to download.

## 0.5.0 - 2026-12-27

- Changed: the brand file names its fonts `headings`, `body` and `plain`. To upgrade: in `type`, rename `display` to `headings`, `text` to `body` and `mono` to `plain`.

## 0.4.40 - 2026-12-27

- Internal: The website shows the parcel app on one page with a brand selector, and offers each brand file with a button.

## 0.4.39 - 2026-12-27

- Internal: Clearer brand cards on the project page.

## 0.4.38 - 2026-12-27

- Internal: Clearer texts above the custom component buttons on the website.

## 0.4.37 - 2026-12-27

- Internal: The website shows the demo libraries on one page with a brand selector.

## 0.4.36 - 2026-12-27

- Added: `region-map` draws parts of a country far away, such as Alaska and Hawaii, in frames under the map.

## 0.4.35 - 2026-12-27

- Fixed: `references` and `reference` draw a line in `grouped-bar-chart` and `stacked-area-chart`.

## 0.4.34 - 2026-12-27

- Added: `region-map`, a map of the world, or of a country by region, with cities and one level down on a click.

## 0.4.33 - 2026-12-27

- Fixed: in the component browser, the dark theme reaches the pages of components whose samples are in frames, and the samples in them.

## 0.4.32 - 2026-12-27

- Internal: the tests of the time limit pass on a busy machine.

## 0.4.31 - 2026-12-27

- Added: `annotations` on `burn-down-chart`, `burn-up-chart`, `combo-chart`, `throughput-chart`, `waterfall-chart` and `candlestick-chart`.
- Added: `series` in a note of a grouped bar chart names the bar it belongs to.
- Fixed: `grouped-bar-chart` and `stacked-area-chart` draw their `annotations`.
- Fixed: the text of a note is in the tooltip, the reading and the data table of every chart that takes notes.
- Changed: the page of chart annotation lists the charts that take notes, with a live sample of each kind.

## 0.4.30 - 2026-12-27

- Changed: The pages of `chart-tooltip` and `chart-with-table-fallback` say that the charts of the library have both built in, show live charts, and give the steps for a chart from elsewhere.

## 0.4.29 - 2026-12-27

- Added: `orientation` on `timeline` draws the line along the row, and `alternate` puts the events on changing sides of it.

## 0.4.28 - 2026-12-27

- Added: `markers` on `unordered-list` and `ordered-list` sets the marker of each level: an icon, a character, or a style of number.
- Changed: Lists nested to a third level have a marker of their own. An ordered list inside bulleted lists only has the numbers 1, 2, 3, where it had letters.
- Changed: The default bullet is smaller, so bulleted and numbered items have the same distance.

## 0.4.27 - 2026-12-27

- Changed: The page of `tree-view` explains the optional text beside a node and shows a tree with sizes and one with labels alone.

## 0.4.26 - 2026-12-27

- Changed: The samples of `paragraph`, `body-text`, `inset-text` and `block-quote` show running text of several lines.

## 0.4.25 - 2026-12-27

- Fixed: A link in a sample of the component browser no longer loads another page.
- Changed: The samples of `visually-hidden-text` say what a screen reader says.

## 0.4.24 - 2026-12-27

- Fixed: `in-page-navigation` marks the section the reader is in after scrolling up. `cf-section-change` has an empty `id` above the first section.

## 0.4.23 - 2026-12-27

- Fixed: `pull-quote` has a closing quotation mark, and both marks are those of the language of the page.

## 0.4.22 - 2026-12-27

- Added: In the component browser, the window of a sample can be dragged to another width and height, also with the arrow keys.

## 0.4.21 - 2026-12-27

- Added: The menu, the toolbar, the documentation pages and the tab icon of the component browser show the brand of the library.
- Added: `library.json` has the `name` of the config.

## 0.4.20 - 2026-12-27

- Changed: `cf-kpi-strip` is `cf-metric-strip`, and the slide `cf-kpi-slide` is `cf-metric-slide`. In the dashboard, `slot="kpi"` is `slot="metrics"`, and the part `kpi` is `metrics`. The properties `--cf-type-kpi-*` are `--cf-type-metric-*`. Replace the old names with the new ones; nothing else changes.

## 0.4.19 - 2026-12-27

- Added: `cf-divider--vertical` for an upright line, and `cf-divider--brand` with `cf-divider--thick` for a line in the brand colors.
- Changed: `cf-brand-band` is gone. Use `cf-divider cf-divider--brand` in its place, and add `cf-divider--thick` for `cf-brand-band--thick`. Where you used `var(--cf-signature-band-image)`, write `linear-gradient(to right, var(--cf-signature-band-stops))`.

## 0.4.18 - 2026-12-27

- Changed: the component browser has no group "Brand identity". Its six items are in Navigation, Actions, Status and Content. Their names and addresses in the package stay; a saved link to one of their pages in a component browser changes.

## 0.4.17 - 2026-12-27

- Internal: the support desk app of the website opens on a page of its own.

## 0.4.16 - 2026-12-27

- Fixed: notices, callouts and the selected item of the side navigation have the corners and lines of the brand on all sides. Set `edge-to-edge` on an `alert-banner` that runs over the full width of the window.

## 0.4.15 - 2026-12-27

- Added: in the component browser, the names of other components and of tokens are links to their pages.

## 0.4.14 - 2026-12-27

- Internal: the website shows the three sample companies with samples of their colors, fonts, corners and lines.

## 0.4.13 - 2026-12-27

- Internal: the website asks for custom components in a section of its own, with new text on every page.

## 0.4.12 - 2026-12-27

- Added: a guide that walks through building a library and using it in an app, on its own page of the website.

## 0.4.11 - 2026-12-27

- Internal: the pages of the website have buttons to request a custom component.

## 0.4.10 - 2026-12-27

- Internal: the website shows a complete sample back office app in three brands.

## 0.4.9 - 2026-12-27

- Internal: the project page shows the three component browsers first, and each demo library page explains itself.

## 0.4.8 - 2026-12-26

- Fixed: in the component browser, the page of a component stayed white in the dark theme.

## 0.4.7 - 2026-12-26

- Internal: a test no longer builds program code from a file path.

## 0.4.6 - 2026-12-26

- Added: the website shows the full library of three brands, Harbor, Orchard and Voltage, where you find a component and try it with your own settings and data.
- Changed: the first page of the component browser says in fewer words how to find and test a component.

## 0.4.5 - 2026-12-26

- Internal: CodeQL leaves out the built demo libraries of the website.

## 0.4.4 - 2026-12-26

- Internal: releases run with version 0.0.7 of the shared release workflow.

## 0.4.3 - 2026-12-26

- Fixed: the guide on the website said that the package is always named `design-system`. It takes the name of the output folder, unless `--name` is given.
- Changed: the text of the project page is clearer.

## 0.4.2 - 2026-12-25

- Changed: the guide on the website builds the library in one step, says how to choose its folder, and shows its use in VanillaJS, Angular, React and Vue in that step.

## 0.4.1 - 2026-12-25

- Added: a built library opens in Storybook, where you find a component, read when to use it, and change its settings, data and HTML, in light and dark. Add `design-system/storybook` to the `addons` of your Storybook.

## 0.4.0 - 2026-12-25

- Changed: a built library has one stylesheet. To upgrade: import `design-system/styles.css` in place of `fonts.css`, `tokens.css`, `elements.css` and `icons.css`.
- Changed: the folder of a library has no `dist` level. To upgrade: in a page of plain HTML, take `dist/components/` and `dist/fonts/` out of each address and load `design-system/styles.css` and the scripts in `design-system/html/`. The next build removes the old `dist` folder.
- Changed: `defineAll` is now `loadConfection`. To upgrade: import `loadConfection` from `design-system/confection`, or from `design-system/html/confection.js` in plain HTML.
- Fixed: a page no longer loads every token twice.

## 0.3.23 - 2026-12-25

- Internal: Bump the npm group across 2 directories with 1 update

## 0.3.22 - 2026-12-24

- Internal: a slow mirror no longer fails the checks, because a retry stops everything the attempt before it started.

## 0.3.21 - 2026-12-24

- Internal: the documents say who may approve a pull request, and that nobody bypasses a required test.

## 0.3.20 - 2026-12-24

- Added: the README and the project page show the test coverage and the SonarQube quality gate.

## 0.3.19 - 2026-12-24

- Internal: number functions are called by their names on `Number`, and a lint rule holds that.

## 0.3.18 - 2026-12-24

- Fixed: the column chooser, the transfer list, the data tables, the user menu and the tooltips of stacked bar, stacked column and pyramid charts no longer show English words on a page in another language.

## 0.3.17 - 2026-12-24

- Fixed: an email template with a tag that is never closed and many spaces after its braces no longer hangs `renderTemplate`.

## 0.3.16 - 2026-12-24

- Internal: the team that owns the code has a new name.

## 0.3.15 - 2026-12-24

- Added: A document of every setting of the config.
- Added: `confection build` prints what it worked out from the config, and each setting that has no effect.
- Fixed: `color.neutral.name`, `color.neutral.hueHex` and `color.neutral.hueFrom` work with `color.seeds`.
- Fixed: A config that lists its color families builds without `signature.band`.

## 0.3.14 - 2026-12-24

- Fixed: `theme.default` with `dark` makes every page dark that names no theme. It had no effect before.
- Fixed: Scroll bars, date fields and other parts that the browser draws have the theme of the page, not of the device.
- Added: `data-theme="system"` has a page follow the device.

## 0.3.13 - 2026-12-24

- Fixed: `color.seeds` with `from: "logo"` reads the brand colors from an SVG or a PNG. Every such build stopped before.

## 0.3.12 - 2026-12-24

- Fixed: `color.ramp.chroma` takes `even`, `muted` and `vivid`, and `color.ramp.hueDrift` takes `natural`. The builder stopped on them before.

## 0.3.11 - 2026-12-24

- Changed: The README and the project page no longer show the OpenSSF Best Practices badge.

## 0.3.10 - 2026-12-24

- Internal: Bump the npm group across 4 directories with 8 updates

## 0.3.9 - 2026-12-24

- Internal: The browser tests no longer stall in WebKit at the first open list, and an `npm` command that hangs ends with a message.

## 0.3.8 - 2026-12-24

- Changed: An email template that names a list or an object as a value stops with "Template value is a list or an object, not a text", and names the value.
- Internal: The linter runs the type-aware rules, with zero warnings.

## 0.3.7 - 2026-12-24

- Internal: Dependabot updates the image of the screen reader tests.

## 0.3.6 - 2026-12-24

- Internal: The checks and the release run only through the shared workflow of BlueRival.

## 0.3.5 - 2026-12-24

- Internal: Releases come from the workflow that BlueRival's open-source projects share.

## 0.3.4 - 2026-12-24

- Internal: The browser tests no longer stall in WebKit on the first rounded or layered shadow.

## 0.3.3 - 2026-12-24

- Fixed: `cf-card-collection` now sorts by status, by its label. Before, sorting by status changed nothing.

## 0.3.2 - 2026-12-24

- Internal: The examples of wrong use no longer replace each other's values.

## 0.3.1 - 2026-12-24

- Internal: The badge row shows only what a test, a scanner or an outside service proves.

## 0.3.0 - 2026-12-24

- Changed: the types of chart rows, cards, filter values, chart options and email data say what they may hold, where they took anything before. To upgrade TypeScript code: remove functions and class instances from chart rows and cards, and turn dates in email data into texts. For an object typed with an `interface`, use a `type`, because TypeScript does not take an interface here.
- Changed: `cf-filter-error` always carries an `Error`. To upgrade: when your filter fails with something else, read it from `detail.error.cause`.
- Changed: the details of `cf-point-focus` of the bar charts, the scatter plots and the status strip have a type. To upgrade TypeScript code: remove casts of `event.detail` that no longer compile.

## 0.2.40 - 2026-12-23

- Added: the README and the project page show the OpenSSF Best Practices badge.

## 0.2.39 - 2026-12-23

- Internal: a development dependency with known vulnerabilities is updated. The published library never held it.

## 0.2.38 - 2026-12-22

- Internal: the generator of the documentation site is deleted.

## 0.2.37 - 2026-12-22

- Changed: the project page links to the README for the documentation. The site at bluerival.github.io/confection is taken down.

## 0.2.36 - 2026-12-22

- Internal: the script that records the health metrics sends nothing it read from a file.

## 0.2.35 - 2026-12-22

- Internal: the library is built and checked with TypeScript 7.1.2.

## 0.2.34 - 2026-12-22

- Added: the project page on bluerival.com shows the badges of the README.

## 0.2.33 - 2026-12-22

- Internal: a pull request merges only when every check that can fail has passed, the security checks included.

## 0.2.32 - 2026-12-22

- Internal: a pull request that is queued again is no longer dropped because of a check that failed in an earlier turn.

## 0.2.31 - 2026-12-22

- Internal: Socket scans the dependency changes of every pull request, and its check is required.

## 0.2.30 - 2026-12-22

- Internal: the browser tests draw a blurred shadow in WebKit once before they start, so a cold graphics cache no longer fails them.

## 0.2.29 - 2026-12-21

- Internal: a failed use of a trial application keeps a Playwright trace.

## 0.2.28 - 2026-12-21

- Internal: Bump the npm group across 1 directory with 4 updates

## 0.2.27 - 2026-12-21

- Internal: `metrics.json` records the time of the latest release.

## 0.2.26 - 2026-12-21

- Added: the project's page links to the full documentation of every component.

## 0.2.25 - 2026-12-21

- Internal: a release test no longer fails now and then while it removes its temporary repository.

## 0.2.24 - 2026-12-21

- Changed: the README follows the layout of the open-source standard, with a section for the command and for each function.

## 0.2.23 - 2026-12-21

- Internal: the test jobs stop a slow install of the browser engines after 4 minutes and try again.

## 0.2.22 - 2026-12-21

- Added: the README shows a Socket badge with the supply-chain score of the latest release.

## 0.2.21 - 2026-12-21

- Internal: releases publish in order by themselves. A published release reruns the release above it that waited, and a job whose runner was lost runs again.

## 0.2.20 - 2026-12-20

- Internal: the release check works on a tag whose commit changed many files.

## 0.2.19 - 2026-12-20

- Internal: README badges for Scorecard and npm; the screen reader test image is pinned to its digest.

## 0.2.18 - 2026-12-20

- Internal: the Node.js lines are tested on Linux x64 only.

## 0.2.17 - 2026-12-20

- Internal: the limit of `npm test` is 3 minutes.

## 0.2.16 - 2026-12-20

- Internal: each release publishes its documentation to GitHub Pages.

## 0.2.15 - 2026-12-20

- Internal: metrics.json says where the lint count is held and why the release time is not measured.

## 0.2.14 - 2026-12-20

- Internal: the test workflow says which systems, processors and browsers are tested, and why.

## 0.2.13 - 2026-12-20

- Internal: the code that runs in the test page has its own typed files.

## 0.2.12 - 2026-12-20

- Internal: the code is formatted by Prettier and linted by oxlint with zero findings, and a pre-commit hook runs both with the type check.
- Internal: lint rules of our own forbid recursion and the type `unknown` in new code.
- Internal: real types and zod schemas in place of `unknown` in the builder, shared code, test helpers and components.
- Internal: the element coverage maps each function of a compiled component to its own line.
- Internal: guards that no input can reach are removed, and the ones an input can reach are tested, so line coverage is back above its floors.

## 0.2.11 - 2026-12-20

- Internal: a release that cannot publish yet no longer holds the release line while its tests run.

## 0.2.10 - 2026-12-20

- Fixed: `match:font` ranks a font whose letters draw no ink, rather than giving it no difference.
- Internal: property tests with fast-check on the config, the command line and the font ranking.

## 0.2.9 - 2026-12-20

- Internal: Bump the npm group across 4 directories with 6 updates

## 0.2.8 - 2026-12-20

- Internal: Bump the actions group across 1 directory with 5 updates

## 0.2.7 - 2026-12-20

- Internal: the type check refuses comments that switch a check off, and a test keeps wrong uses of the library's types refused.

## 0.2.6 - 2026-12-20

- Internal: metrics.json holds the OpenSSF Scorecard score.

## 0.2.5 - 2026-12-20

- Internal: a draft pull request runs the Node.js lines on Linux only.

## 0.2.4 - 2026-12-20

- Internal: the label `release` starts the release queue again, through a `pull_request` workflow.

## 0.2.3 - 2026-12-20

- Internal: the release queue waits until GitHub has its own push before it reads the head of the pull request.

## 0.2.2 - 2026-12-20

- Fixed: the release workflow accepts the commit ids of this repository, so versions reach npm. 0.2.0 and 0.2.1 were never published.

## 0.2.1 - 2026-12-20

- Fixed: the release workflow starts, so versions reach npm. 0.2.0 was never published; this is the first version on npm.

## 0.2.0 - 2026-12-20

- Added: the first release on npm. Confection builds a web component library from one config of fonts, colors, corners and lines, for plain JavaScript, Vue, React and Angular. Every version before 1.0.0 is a pre-release.
- Added: arrows turn around in pages written right to left.
- Added: the first day of the week, the 24-hour clock and the decimal mark follow the language of the page.
- Added: Confection runs on Node.js 22.18.0 and newer, on Linux and macOS, x64 and arm64.
- Added: the README shows the status of the tests and the security checks, and the license.
- Added: Confection's page at bluerival.com/oss/confection, with demos built from the library as it is, and its release history.
