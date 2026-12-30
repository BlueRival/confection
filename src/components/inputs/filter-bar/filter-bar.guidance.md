## When to use

- A list or `data-table` holds more than 20 records, such as service projects, budgets, security findings, or approvals.
- Users share a filtered view: the page writes the filters of `cf-filters-change` into its address.
- Users narrow the list by name and by properties such as an account, an environment, or a status.
- The page shows `empty-state` with `kind="no-results"` when no record matches the search or the filters.

### What you put in, and what the bar adds

You put in the fields:

- The search field, in the slot `search`.
- A field for each property, such as a `select` or a `multiselect`. Its `name` is the key of the column.

The bar adds the rest:

- A tag for each filter in use. Its button takes the filter away.
- The "Clear all" button and the number of results, such as "12 of 36 projects".
- With little room, a "Filters" button that opens the fields in a drawer.
- One event, `cf-filters-change`, for every change of any field.

### Connect it to a table

Give the bar the `id` of the table. It is the same for every build target, and needs no script:

```html
<cf-filter-bar noun="projects" table="#projects">
  <cf-text-input slot="search" name="q" type="search" label="Search projects"></cf-text-input>
  <cf-select name="environment" label="Environment"></cf-select>
</cf-filter-bar>
<cf-data-table id="projects"></cf-data-table>
```

### Connect it to a server

When a server holds the records, leave `table` out, and load the results when the filters change. In plain JavaScript:

```js
bar.addEventListener('cf-filters-change', async ({ detail }) => {
  const query = new URLSearchParams(detail.filters.map(({ name, value }) => [name, value]));
  const found = await (await fetch(`/projects?${query}`)).json();
  table.rows = found.rows;
  bar.count = found.rows.length;
  bar.total = found.total;
});
```

In the other frameworks only the way to listen differs:

- React: `<CfFilterBar onCfFiltersChange={load}>`
- Vue: `<CfFilterBar @cf-filters-change="load">`
- Angular: `<cf-filter-bar (cf-filters-change)="load($event)">`

## When not to use

- The list has 20 records or fewer: show all of them and let the user sort.
- The filter is a time period: use `date-range-picker` with `presets`.
- The user finds a page or a service anywhere in the site: use a `combobox` in a search form, as the example "Site search" shows.
- The user chooses an answer in a form: use the form controls.

## Content rules

1. The search label names what is searched: "Search projects".
2. A filter label is a noun: "Account", "Environment", "Status". The option for no filter is "All environments".
3. The count uses digits and the plural noun: "12 of 36 projects". With no filter it reads "36 projects".
4. A tag's accessible name is "Remove filter: Environment: Production".
5. The Filters button reads "Filters", and "Filters (2)" with 2 tags shown, the search counted as one. The drawer's button reads "Show 12 results".
6. The page's no-results message says what to do: "No projects match your search and filters. Clear all to see all 36 projects."

## Accessibility

- 1.3.1 Info and relationships: the search and the filters are a `search` landmark. Each control keeps its own label. The applied filters are a list named "Applied filters".
- 1.4.1 Use of color: a tag is text with a close icon. It never relies on color alone.
- 2.1.1 Keyboard: every action works with Tab, Enter, Space, and Escape.
- 2.4.3 Focus order: removing a tag moves focus to the next tag, then to the search field.
- 2.5.8 Target size: each control is 40 px tall, and each tag is 32 px tall.
- 4.1.3 Status messages: the count is announced politely after each change.
- ARIA pattern: none for the bar. The drawer follows the modal dialog pattern. The Filters button has `aria-haspopup="dialog"` and `aria-expanded`.

## Related items

- `date-range-picker`: the time period, which sits beside the bar.
- `multiselect`, `combobox`, `select`, `text-input`: the controls that go in the bar.
- `drawer`: holds the filters on a narrow container.
- `data-table`, `empty-state`: the list and its empty message.
