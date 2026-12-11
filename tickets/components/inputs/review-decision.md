# review-decision

- Kind: component of the group inputs
- Element: `src/components/inputs/review-decision`
- Spec file: `src/components/inputs/review-decision/review-decision.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/review-decision/review-decision.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-review-decision`
- [x] Renders `bx-review-decision` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-review-decision`: settings

- [x] `decisionHeading` (`string`, default `'Decision'`): what it changes; the attribute `decision-heading`
- [ ] `evidence` (`ReviewCheck[]`, default `[]`): what it changes
- [x] `evidenceHeading` (`string`, default `'Evidence'`): what it changes; the attribute `evidence-heading`
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `result` (`string`, default `''`): what it changes; the attribute `result`, which the component writes back
- [ ] `resultHeading` (`string`, default `''`): what it changes; the attribute `result-heading`
- [ ] `resultText` (`string`, default `''`): what it changes; the attribute `result-text`
- [x] `summaryHeading` (`string`, default `'Summary'`): what it changes; the attribute `summary-heading`

### `bx-review-decision`: slots

- [x] slot `decision`: The decision form: the choice, the reason, and the submit button. Drawn under the `decision-heading`. Hidden when `result` is set.
- [x] slot `result-actions`: The link or button after the result text, such as "Back to approvals".
- [x] slot `summary`: The request as a key-value list. Drawn under the `summary-heading`.

### `bx-review-decision`: parts

- [x] part `base`: The layout: summary and evidence beside the decision panel from the wide range.
- [x] part `check`: One check with its name, detail, and result.
- [x] part `decision`: The decision panel.
- [x] part `decision-heading`: The decision heading.
- [x] part `evidence`: The evidence region.
- [x] part `evidence-heading`: The evidence heading.
- [x] part `evidence-list`: The list of checks.
- [x] part `main`: The column that holds the summary and the evidence.
- [x] part `result`: The recorded decision, which replaces the decision panel.
- [x] part `result-actions`: The region that holds the result actions.
- [x] part `result-text`: The sentence that says what happens next.
- [x] part `result-title`: The result heading. It takes focus when a decision is recorded.
- [x] part `summary`: The summary region.
- [x] part `summary-heading`: The summary heading.

### `bx-review-decision`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-review-decision__result--rejected`
- [x] modifier `.bx-review-decision__result--returned`
- [ ] the classes of its parts: `__check`, `__check-detail`, `__check-name`, `__check-result`, `__decision`, `__evidence`, `__main`, `__page`, `__result`, `__result--rejected`, `__result--returned`, `__result-text`, `__result-title`
