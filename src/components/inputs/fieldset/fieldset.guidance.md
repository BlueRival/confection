## When to use

- Several fields answer one question: the parts of an address, a start and end time, a name in parts.
- A set of related checkboxes or radio buttons needs a shared question. `radio-group` and `checkbox-group` already render a fieldset, so use this item for the groups they do not cover.
- The question is also the page heading. A single-question page puts the heading in the legend.

## When not to use

- Fields are related only by topic. Use a heading, such as `section-heading`, and separate fields.
- A group of radio buttons or checkboxes. Use `radio-group` or `checkbox-group`.
- A group that the user collapses or expands. Use `details` or `accordion`.
- A group of unrelated buttons. Use `button-group`.

## Content rules

1. The legend is a question or a plain name in sentence case with no colon: "Mailing address".
2. Use the page heading legend only when the group is the only content of the page. Use one per page.
3. Do not repeat the legend in the label of the first field. A label such as "Street address" is enough.
4. A hint says how to answer the whole group: "Use the address where you receive mail."
5. A fieldset needs 2 or more fields. A legend over one field is a label.

## Accessibility

- 1.3.1 Info and relationships: the legend names the group in the accessibility tree, and the hint and error describe it.
- 3.3.2 Labels or instructions: every group has a visible legend.
- 2.4.6 Headings and labels: a page heading legend holds a heading element, so the page has a heading that is also the group name. The `heading-level` attribute (1 to 6, default 1) sets its level.
- 3.3.1 Error identification: the group error starts with "Error:" for screen readers and shows an icon and a bar.
- ARIA pattern: group. The tag draws a `div` with `role="group"`, named by the legend with `aria-labelledby` and described by the hint and error with `aria-describedby`. A native `fieldset` in a shadow root does not group the controls that a page puts between the tags. When a page writes the fields itself, a native `fieldset` and `legend` is the right markup.

## Related items

- `form-field`: the label, hint, and error structure of one field. A form field can itself be a fieldset.
- `radio-group`, `checkbox-group`: groups of choices that render a fieldset.
- `form`: checks the answers and lists every problem at the top.
- The examples "Date and time" and "Start and end time": two pickers in the `row` slot, with one error for both.
