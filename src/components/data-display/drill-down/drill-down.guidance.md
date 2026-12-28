## When to use

- A summary figure has records behind it: company-wide spend by account leads to one account's projects, and one project's spend by service.
- A table row names an entity that has its own page.
- A count of items needing attention leads to the list of those items.

## When not to use

- Showing more fields about one row without leaving the list: use an expandable row or `accordion`.
- Opening a record to edit it in place: use `modal-dialog` or a form page.
- Moving between sibling pages of one section: use `side-navigation` or `tabs`.
- Moving to a page that has no relation to the figure selected: use a plain `link`.

## Content rules

1. Each level is a block between the tags with its id in `data-level` and its title in `data-title`. A level that is loaded later has no block: the page adds it when it hears `cf-drill-open`.
2. A row link names the entity: "Harbor Supply Company". It never says "View" or "Details".
3. A stat block link is the stat block label: "Projects over budget". The figure is read with the label.
4. The destination title is the name of the entity or the condition: "Harbor Supply Company", "Projects over budget".
5. The context line states the period in words and each active filter: "October 2026, all environments".
6. A figure that links to a list says the number of items in the list. The list heading repeats the number: "3 projects over budget".
7. A back link reads "Back to " and the name of the previous level: "Back to Company-wide spend".

## Accessibility

- 2.4.4 Link purpose (in context): every link text names its destination. Two links that go to different places never share the same text.
- 2.4.8 Location: the breadcrumb tells the user where the page is in the set of levels.
- 2.4.3 Focus order and 3.2.2 On input: selecting a link moves focus to the destination's heading. Changing a filter does not move focus. The title is a real heading. The `heading-level` attribute (1 to 6, default 1) sets its level.
- 1.3.1 Info and relationships: a linked stat block has one link, so a screen reader reads the label and the figure as one item. The stretched link area uses a pseudo element and adds no extra tab stop.
- 1.4.1 Use of color: links are underlined, and a link is never marked by color alone.
- ARIA pattern: breadcrumb, see `breadcrumb`. The current page has `aria-current="page"`.

## Related items

- `breadcrumb`: shows the path taken.
- `date-range-picker`: the period that every level carries.
- `filter-bar`: the filters that every level carries.
- `stat-block`, `metric-strip`, `data-table`: the sources.
- `link`: the link style.
