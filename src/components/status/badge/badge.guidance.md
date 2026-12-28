## When to use

- A count beside a heading, a tab or a navigation item, such as 47 open findings.
- A short word on a feature or a record, such as "Beta", "New" or "Read only".

## When not to use

- The state of a service or a request, such as "Outage" or "Approved": use `status`.
- A category of an item, such as a service or an account: use `tag`.
- A count that is the main figure: use `stat-block`.
- A message that needs a sentence: use `callout`.
- A filter that a person can remove: use `tag` with `removable`.

## Content rules

1. Give a count as a number in `count`. The badge writes the number marks of the page and cuts a count above `max`.
2. Say what is counted in `counts`, in the plural: "open findings". Leave it out only when the element beside the badge already says it to a screen reader.
3. Leave the badge out when the count is 0, unless 0 is the answer that the reader needs.
4. A word badge holds 1 or 2 words in sentence case, with no final period.
5. Use `solid` for one badge in a view at most, the one that matters most.

## Accessibility

- 1.4.1 Use of color: the badge always holds text. The color is an extra cue.
- 1.4.3 Contrast (minimum): every text and background pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: a screen reader hears the whole count and what it counts, also when the badge shows "99+".
- In forced colors mode the badge has an outline.
- ARIA pattern: none. A change of the count is not announced.

## Related items

- `status`: the state of a service or a request.
- `tag`: a category, or a filter that can be removed.
- `tabs`: a usual place for a count.
- `stat-block`: a count as the main figure.
