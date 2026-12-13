## When to use

- Show a chart or diagram that the text refers to by number, such as "Figure 2".
- Show an image that needs a description and a source.
- Show a table that other text refers to as a figure.

## When not to use

- A chart that sits in a card with its own title: use `card` with a title and a source in its footer.
- A decorative image: use `image` with empty alt text and no caption.
- A table that has its own caption: use `table` with `table-caption`.
- A short quotation with an attribution: use `block-quote` or `pull-quote`.

## Content rules

1. The label is "Figure" and a number, followed by a period: "Figure 2." Numbers run in order through the document.
2. The text states what the figure shows and the date range, and ends with a period: "Monthly cloud spend by account, July to October 2026."
3. The source names the origin and the date: "Source: Cloud Billing export, October 2026."
4. Every image and chart in `media` has alt text that states what it shows, or a text alternative nearby. A chart's alt text states its main finding.
5. Text in the body refers to the figure by its number.

## Accessibility

- 1.1.1 Non-text content: the media carries alt text, or an `aria-label` for a chart drawn in SVG, and the caption gives a description.
- 1.3.1 Info and relationships: the `figure` element ties the media to its `figcaption`.
- 1.4.3 Contrast (minimum): caption text meets 4.5:1 in both modes. The source line uses `color.text.tertiary`, which meets 4.5:1.
- 1.4.10 Reflow: media scales to the container. A wide table scrolls inside a region that has a name and can take focus, which WCAG 1.4.10 allows for data tables.
- 2.1.1 Keyboard: a scrolling table region is focusable with Tab.
- ARIA pattern: none. A scrolling region uses `role="region"`, `tabindex="0"`, and an `aria-label`.

## Related items

- `caption-text`: the text style of the caption.
- `image`: the image on its own.
- `table-caption`: the caption of a table that is not a figure.
- `chart-with-table-fallback`: a chart with a data table for readers who cannot see the chart.
