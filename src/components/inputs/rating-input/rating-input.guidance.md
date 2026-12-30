## When to use

- The user gives one thing a rating on a short scale, such as a visit, a product, or an article.
- A page shows a rating, such as the average of many. Set `readonly`.

## When not to use

- The answer is yes or no. Use a `button-group` that keeps one choice.
- The choices are not steps of one scale. Use `radio-group`.
- The scale has more than 10 steps, or the exact number matters. Use `number-input` or `slider`.
- The survey needs a scale with a middle that means "neither". Use `radio-group` with the words written out.

## Content rules

1. Ask a question in the label: "How was your visit?"
2. Keep 5 stars unless the rating is compared with ratings from another scale.
3. Give each step a word when people could read the scale in different ways. Give one word for every star, from the lowest up.
4. Do not choose a rating for the user in advance.
5. Make the rating optional unless the task cannot go on without it. The user can then take the rating away again.
6. Beside an average, say how many ratings it comes from, such as "128 reviews". Put that text on the page after this item.

## Accessibility

- 1.3.1 Info and relationships: the stars are native radio buttons in a fieldset that the label names. Each one is named "4 out of 5, Good".
- 1.4.1 Use of color: a filled star and an empty star have different shapes of fill, and the rating is in words beside the stars.
- 2.1.1 Keyboard: Tab moves to the stars, and the arrow keys choose a rating.
- 2.5.8 Target size: each star is 44 px square. Ten stars on a narrow screen are narrower, and no star is under 24 px.
- A rating that is only shown is read as text: "4.3 out of 5". Its stars are hidden from screen readers.
- ARIA pattern: radio group.

## Related items

- `radio-group`: one choice from options that are not steps of a scale.
- `button-group`: a yes or no answer about a page.
- `slider`: a number on a longer scale.
