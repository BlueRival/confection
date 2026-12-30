## When to use

- A page that opens from a row in a `list-page`, such as 1 service project, 1 request, or 1 budget.
- A record with more than 1 kind of information: its facts, its related records, and its history.
- A page where the reader changes the record or acts on it.

## When not to use

- A queue the reader works through, comparing records: use `list-and-detail`.
- A page that creates or edits the record in steps: use `multi-step-form` or `form-page`.
- A page for a person's own settings: use `tabs` with the tabs down the side.
- A record with 4 or fewer facts and no related items: show it in a panel on the page that links to it.

## Content rules

1. The `h1` is the name of the record as people know it: "storefront-prod".
2. The status pill says the state in words: "Healthy", "Archived". It never uses color alone.
3. The primary action names the change: "Edit budget". The menu is named "More actions".
4. Tab names are nouns: "Overview", "Budget", "Security findings", "Activity". A count appears as the tab badge.
5. Field labels are nouns in sentence case. Values are the literal value: "October 28, 2026", "$48,200".
6. Activity entries state who did what in 1 sentence, with the date and time zone: "Elena Ruiz changed the monthly budget from $55,000 to $60,000."
7. A related table has a heading that names the relation: "Projects in this workload".

## Accessibility

- 2.4.8 Location: the breadcrumb shows where the record is, and its last item has `aria-current="page"`.
- 1.3.1 Info and relationships: the `h1` names the record. Each panel is a `section` labelled by its `h2`. Fields are a description list. Activity is an ordered list.
- 1.3.1 Info and relationships: the title is a heading at the level of `heading-level` of `cf-detail-page` (1 to 6, default 1), and the title of a panel is a heading at the level of `heading-level` of `cf-detail-panel` (default 2).
- 4.1.2 Name, role, value: tabs follow the Tabs pattern, and the menu follows the Menu Button pattern.
- 1.4.1 Use of color: status and severity have words.
- 3.3.4 Error prevention: delete and archive use a confirmation dialog.
- 4.1.3 Status messages: the `alert-banner` that confirms an action has `role="status"`.
- 1.4.10 Reflow: 1 column at 320 CSS pixels. Tables scroll inside a focusable region.
- ARIA pattern: Tabs, Menu Button.

## Related items

- `app-shell`: the frame.
- `breadcrumb`, `tabs`, `dropdown-menu`, `status`, `key-value-list`, `data-table`, `alert-banner`: the parts.
- `confirmation-dialog`: destructive actions.
- `list-page`: the page that links here.
