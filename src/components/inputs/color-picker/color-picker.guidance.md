## When to use

- Ask for a color that can be any color: the color of a label, a team, a calendar, or a brand.
- Offer a set of colors, and let the user set another one.

## When not to use

- The user picks one of a few named options, and the color only illustrates them: use `radio-group` or `select`.
- The page shows a color and asks for nothing: show it beside its code as text.

## Content rules

1. The label names what gets the color, in sentence case with no colon: "Label color".
2. The control adds an example of a code after the hint, so the hint does not repeat it.
3. Give every color to choose from a name in plain words: "Forest green", not its code. A screen reader says the name.
4. Order the colors to choose from by hue, and offer 24 or fewer.
5. Turn on `opacity` only where a transparent color can be used. The hint then says what is seen through it.
6. Turn on `inline` where the page changes while the color moves, such as a preview beside the field. A popup would cover what the user watches.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.4.1 Use of color: the code is always written in the field, and each color to choose from has a name. The chosen one has a ring and `aria-pressed`.
- 2.1.1 Keyboard: typing a code alone completes the task. In the area the arrow keys move the color by 1 percent, and by 10 percent with Shift. Alt and Arrow Down opens the popup, and Escape closes it. With `inline` there is no popup: the area and the sliders follow the field in the Tab order.
- 2.5.7 Dragging movements: a press in the area or on a slider sets the color without a drag.
- 2.5.8 Target size: the field is 40 px tall, and each color to choose from is at least 32 px.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a text that is no color stays in the field, and the error gives an example of a code.
- 4.1.2 Name, role, value: the area is two sliders, one for the strength and one for the brightness, and each says its percentage. The hue says its degrees.

## Related items

- `slider`: the hue and the opacity are sliders.
- `radio-group`, `select`: one of a few named options.
- `form-field`, `text-input`: the label, hint, error, and field.
