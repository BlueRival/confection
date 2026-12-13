## When to use

- A system downstream accepts only so many characters: a ticket title, a records field, or a summary that appears in a list.
- The limit is a real constraint. The count states a limit that exists, so do not use it to suggest a length.
- The limit is on a `text-input`, a `textarea`, or any other field with a text value.

## When not to use

- The field has no limit.
- The limit is in words or lines. This item counts characters only.
- The field is a `textarea` and the page needs only the count under the box. The `textarea` has a built-in count.

## Content rules

1. The text is "N characters remaining" or "N characters too many". For 1, it is "1 character remaining".
2. Say the limit in the field's hint when it is not obvious: "Up to 80 characters."
3. Do not count down from a limit the user does not need. The count shows from the first character.
4. When over the limit, the field error states the fix: "Shorten the title by 12 characters".

## Accessibility

- 1.3.1 Info and relationships: the field has its own label. The count is supporting text under it.
- 3.3.1 Error identification: the over state is a text message, "N characters too many", so it is not color alone.
- 4.1.3 Status messages: the hidden polite message announces the count after a pause and only near the limit, so the user does not hear a message on each key press.
- 1.4.3 Contrast: both count colors meet 4.5:1 against the surface in both modes.
- ARIA pattern: a live region (`aria-live="polite"`) in a hidden paragraph. No ARIA role is added.

## Related items

- `textarea`: has a built-in count that follows the same rules.
- `text-input`: the most common field that needs a count.
- `form-field`: the label, hint, and error structure.
- `live-region-announcer`: the component behind the hidden message.
