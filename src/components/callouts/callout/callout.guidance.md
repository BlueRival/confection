## When to use

- Set one message apart from the text around it: a note, a finished step, a deadline, a problem that blocks the reader, or a legal limit.
- Lead a report or a section with its one conclusion: the type `insight`.
- Mark an aside of the author in running text, such as a condition or a decision that is needed: set `plain`, which draws the line at the side only.
- State a recommendation with its reasons and facts: the type `brand` with the action as its title, as the example "Recommendation" does.
- Repeat a kind of message that only your product has, such as a tip or an exercise: define a type of your own with `defineCallout`, and use it by name.

## When not to use

- The message applies to the whole page or site: use `alert-banner`.
- The message closes by itself: use `toast`.
- A single field has an error: use the error message of `form-field`.
- The message asks the reader to confirm an action: use `modal-dialog`.
- Only the handling level of a document must be shown, in a line or in a list: use a `tag` with the icon `lock`.
- The message is a long explanation: write it as body text under a heading.

## Content rules

1. The title states the message in sentence case with no final period: "Submit by November 30, 2026". A `warning` and an `error` always have a title.
2. The body gives the most important fact first, then the next step, and runs no longer than 60 words. An `error` says what to do and does not blame the reader.
3. Any component can stand in the body. An `insight` holds one figure in a `stat-block`, a sentence with the comparison, and a `source-reference-line`.
4. A `restricted` callout says who may use the content and what they must not do, links to the policy, and stands before the content. It never holds a sample of the data.
5. Actions use verbs: "Renew certificate".
6. No more than 2 callouts in a row, and 1 `strong` callout on a page.
7. A `plain` callout is an aside, never a warning or an error: it has no icon, so only its color would give the meaning.

## Accessibility

- 1.4.1 Use of color: the icon and the title give the meaning. The color adds to them.
- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the surface and on the fill of `strong`, in both modes.
- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`), because the title or the body states the meaning.
- 3.3.1 Error identification: a callout above a form names each field with an error, as a link to the field.
- 4.1.3 Status messages: set `live` on a callout that appears after a user action. An `error` is then an alert that interrupts, and every other type waits. A callout that is on the page when it loads has no `live`.
- ARIA pattern: `role="note"`, or `alert` or `status` with `live`. The title names the callout (`aria-labelledby`).

## Related items

- `alert-banner`: a message for a whole page.
- `inline-message`: one line beside the thing it is about.
- `toast`: a message that closes by itself.
- `form`: checks the answers and lists the problems at the top of a form.
- `stat-block`, `source-reference-line`: the figure and the source of an `insight`.
- `tag`: with the icon `lock`, the handling level in one line.
