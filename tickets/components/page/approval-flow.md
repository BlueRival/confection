# approval-flow

- Kind: component of the group page
- Element: `src/components/page/approval-flow`
- Spec file: `src/components/page/approval-flow/approval-flow.spec.ts`
- Run: `npm run test:elements -- src/components/page/approval-flow/approval-flow.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-approval-flow`, `bx-approval-stage`
- [x] Renders `bx-approval-flow` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-approval-flow`: settings

- [x] `activityHeading` (`string`, default `'Activity'`): what it changes; the attribute `activity-heading`
- [ ] `events` (`ApprovalEvent[]`, default `[]`): what it changes
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `nextWhen` (`string`, default `''`): what it changes; the attribute `next-when`
- [x] `nextWho` (`string`, default `''`): what it changes; the attribute `next-who`
- [x] `number` (`string`, default `''`): what it changes; the attribute `number`
- [x] `state` (`string`, default `'Draft'`): what it changes; the attribute `state`, which the component writes back

### `bx-approval-flow`: events

- [ ] `bx-action` (detail `{ action: string; }`): The requester selected an action. `detail.action` is `submit`, `delete`, `withdraw`, `resubmit`, or `restart`.
- [ ] `bx-state-change` (detail `{ state: string; previous: string; action: string; }`): The element changed its own state after an action. `detail` is `{ state, previous, action }`.

### `bx-approval-flow`: slots

- [x] the default slot: The summary beside the flow, such as a card with the request details. Add the stages as `bx-approval-stage` tags.

### `bx-approval-flow`: parts

- [ ] part `action`: One action button.
- [ ] part `actions`: The row of actions.
- [x] part `activity`: The region that holds the activity heading and list.
- [x] part `activity-title`: The heading of the activity list.
- [x] part `base`: The layout that holds the flow, the activity, and the summary.
- [x] part `card`: The card around the flow.
- [x] part `event`: One event.
- [x] part `events`: The list of events, newest first.
- [ ] part `flow`: The flow: the header, the tracker, the next step, and the actions.
- [ ] part `header`: The region that holds the request number and the status pill.
- [ ] part `marker`: The marker of a stage.
- [ ] part `next`: The next-step panel.
- [ ] part `next-when`: The line that gives the date.
- [ ] part `next-who`: The line that names who acts next.
- [ ] part `number`: The request number.
- [ ] part `stage`: One stage.
- [ ] part `stage-detail`: The detail line of a stage.
- [ ] part `stage-name`: The name of a stage, with hidden text that gives its state.
- [x] part `status`: The polite status region that announces a new state.
- [ ] part `status-pill`: The pill that names the state.
- [x] part `summary`: The region that holds the default slot.
- [ ] part `tracker`: The ordered list of the stages.

### `bx-approval-flow`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-approval-stage`: settings

- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`

### `bx-approval-stage`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-approval-flow__next--closed`
- [ ] modifier `.bx-approval-flow__stage--current`
- [ ] modifier `.bx-approval-flow__stage--done`
- [ ] modifier `.bx-approval-flow__stage--rejected`
- [ ] modifier `.bx-approval-flow__stage--returned`
- [ ] modifier `.bx-approval-flow__stage--upcoming`
- [ ] the classes of its parts: `__actions`, `__activity`, `__event`, `__event-date`, `__event-text`, `__header`, `__layout`, `__marker`, `__marker-icon`, `__next`, `__next--closed`, `__next-body`, `__next-icon`, `__next-label`, `__next-when`, `__next-who`, `__number`, `__stage`, `__stage--current`, `__stage--done`, `__stage--rejected`, `__stage--returned`, `__stage--upcoming`, `__stage-detail`, `__stage-name`, `__tracker`
