## When to use

- One block of supporting detail is not needed by most readers, such as "How the budget alert thresholds work".
- A page needs an optional explanation next to a form field or a figure.

## When not to use

- 2 or more related sections that read as a list: use `accordion`.
- Every reader needs the content to finish the task: show it on the page.
- The content is a required form field: show the field.
- The content is a short hint: use the hint of `form-field`.
- The content hides a status or an error: show it.

## Content rules

1. The summary names what is inside, not the action: "How budget alerts work", not "Click to read more".
2. Use sentence case, no final period, and at most 8 words.
3. Do not put the only copy of a required instruction in content that is closed.
4. Content is a few paragraphs or a list. It is not a form step.

## Accessibility

- 1.3.1 Info and relationships: native `details` and `summary`. The browser exposes the expanded state.
- 1.4.1 Use of color: the icon turn and the content show the state.
- 1.4.3 Contrast (minimum): summary text meets 4.5:1 in both modes.
- 2.1.1 Keyboard: Enter and Space work.
- 2.3.3 Animation from interactions: the animation is off with reduced motion.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the summary is at least 40 px tall.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices), provided by the native element.

## Related items

- `accordion`: a list of sections with expand all.
- `callout`: content that every reader should see.
- `form-field`: the hint for a short explanation.
