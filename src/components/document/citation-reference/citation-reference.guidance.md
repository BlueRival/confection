## When to use

- Cite a standard, a regulation, a report, or a web page that supports a statement in a document.
- End a report with the list of sources that the text cites.

## When not to use

- The source of a figure, a chart, or a table: use the source line under the caption in `figure-and-caption`.
- The source of a slide figure: use `slide-source-line`.
- A link to another page of the same site: use `link`.
- A note that adds information to the text: write it as a sentence in the text.

## Content rules

1. Number the sources in the order of first citation: [1], [2], [3].
2. The marker follows the punctuation of the sentence: "...each project must have an owner [3]."
3. The marker is the number alone. It never carries words.
4. Write the title of the source as it appears at the source. Write the URL in full, with no shortened link.
5. Write the date of the source in prose: "September 2020". Add "Accessed October 28, 2026" for a web page.
6. A source cited twice keeps its first number.
7. The list has at most 15 sources. A longer list moves to an appendix.

## Accessibility

- 1.3.1 Info and relationships: the sources are an ordered list. The marker is a link with the text "[3]".
- 2.4.4 Link purpose: the title is the link text. The marker is understood in context, and has `aria-describedby` pointing to the entry when the page has more than one list.
- 1.4.3 Contrast (minimum): link and text colors meet 4.5:1 on `color.background.surface` in both modes.
- 2.5.8 Target size (minimum): a marker in running text is an inline link and falls under the inline exception. A marker in a list of links is 24 px tall.
- ARIA pattern: none.

## Related items

- `figure-and-caption`: the source line under a figure.
- `slide-source-line`: the source of a slide.
- `link`: the link style the marker and the title use.
- `ordered-list`: the numbered list that the entries follow.
