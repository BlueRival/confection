## When to use

- Answer frequently asked questions where most readers need only one or two answers.
- Group long reference content, such as the parts of a policy, so readers scroll less.
- Hold secondary content that supports a task but is not needed to finish it.

## When not to use

- Every reader needs the content: show it on the page.
- A single section hides one extra detail: use `disclosure`.
- The content is a set of steps: use `stepper` or an `ordered-list`.
- The sections are peers that people switch between: use `tabs`.
- A form step hides required fields: show the fields. Hidden required fields cause errors that people cannot see.

## Content rules

1. The title names the section or asks the reader's question: "How long does a request take?". Use sentence case.
2. Keep titles to one line where possible, and do not number them.
3. Start each answer with the answer. Do not repeat the question.
4. Keep a section to a few short paragraphs, a list, or a table. Link to a page for more.
5. Do not put the only copy of required information in an accordion.

## Accessibility

- 1.3.1 Info and relationships: each trigger sits in a heading, so the sections appear in the heading outline.
- 2.1.1 Keyboard: Enter and Space open and close every section.
- 2.4.6 Headings and labels: the title describes the content of the section.
- 2.4.7 Focus visible: the ring meets 3:1 in both modes and sits inside the trigger.
- 2.5.8 Target size (minimum): the trigger is 48 px tall and as wide as the list.
- 1.4.1 Use of color: the open state shows a turned chevron and `aria-expanded`, not color.
- 4.1.2 Name, role, value: `aria-expanded` on the trigger gives the state. The `region` is named by its trigger.
- ARIA pattern: Accordion (WAI-ARIA Authoring Practices). Up, Down, Home, and End keys between triggers are optional in that pattern and are not included.

## Related items

- `disclosure`: one section that opens.
- `tabs`: peer sections that replace each other.
- `heading`: the level of the headings above and inside the accordion.
- `paragraph`, `unordered-list`, `table`: content inside a section.
