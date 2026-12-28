## When to use

- A system limits access by role, account, training, or law, and users ask who may use it.
- A `callout` of the type `restricted` needs a page that states the policy.

## When not to use

- The page describes a single notice about a legal limit: use `callout` with the type `restricted`.
- The page explains how to use the system after the user has access: use a how-to guide.

## Content rules

1. The title names the system: "Who can use the Example Company Services portal".
2. The summary names the groups in plain terms: "company employees and contractors with an approved account request can use the portal."
3. Each level has a name that says what it allows: "Viewer", "Contributor", "Owner".
4. The "what it allows" column states actions, not permissions codes: "See spending and findings. Cannot change anything."
5. The steps start with a verb: "Complete the PCI security awareness training."
6. State how long approval takes with a figure: "The project owner approves within 2 business days."
7. State what happens when access ends: "Access ends after 90 days unless the owner renews it."
8. Do not use internal group names unless the user needs them. When they are needed, define them.
9. Do not use legal citations without a plain statement of the rule.

## Accessibility

- 1.3.1 Info and relationships: one `h1`, `h2` per section, a table with a caption and header cells, a real ordered list for the steps.
- 2.4.6 Headings and labels: each heading names its content.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline, and each section heading is one level below it.
- 3.1.5 Reading level: the text is at lower secondary reading level.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels.
- 2.4.5 Multiple ways: the page links from the denied page, the help menu, and the footer.
- ARIA pattern: None.

## Related items

- `callout`: its type `restricted` states the legal limits shown in `limits`.
- `table`, `process-list`, `unordered-list`, `key-value-list`, `callout`: the elements.
- `app-header`, `app-footer`: the portal frame.
