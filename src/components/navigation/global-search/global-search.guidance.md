## When to use

- An application or site has more than about 30 pages or records of several types, such as projects, budgets, and guides, and people look for something by name.
- The search must work from every page, so it sits in the app header.

## When not to use

- The user filters the rows of one table or list: use the search field of `filter-bar`.
- The user chooses 1 value for a form field from a long list: use a combobox in `form-field`.
- A small site with a few pages: use navigation.
- The search form is the main content of a page, such as a search page: use `text-input` with a `button` on a `search-results-page`.

## Content rules

1. The label names the scope: "Search Example Company Services".
2. The placeholder gives an example, not an instruction: "Projects, budgets".
3. A group heading is a plural noun: "Projects", "Budgets", "Guides".
4. A title is the name of the result. The detail line names where it is: "Harbor Supply Company, Production".
5. The last option reads "See all results for" followed by the query in quotes.
6. The empty message is "No suggestions. Press Enter to search all results."

## Accessibility

- 1.3.1 Info and relationships: the form is a `search` landmark. The groups are named by their headings.
- 1.4.1 Use of color: the active option has a bar as well as a tint.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.7 Focus visible: focus stays in the input and the active option is visible.
- 2.5.8 Target size (minimum): the field, the button, and every option are at least 40 px tall.
- 3.3.2 Labels or instructions: the field has a label.
- 4.1.2 Name, role, value: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, and `aria-activedescendant`. The popup is a `listbox` with `option` children in `group` elements.
- 4.1.3 Status messages: the live region announces the number of suggestions without moving focus.
- ARIA pattern: Combobox with Listbox Popup (WAI-ARIA Authoring Practices).

## Related items

- `app-header`: the header that holds it.
- `search-results-page`: the page that the query opens.
- `filter-bar`: the search field of a table or list.
- `text-input`, `button`: the field and the submit button follow the same tokens.
- `empty-state`: with `kind="no-results"`, the page for a query with no results.
