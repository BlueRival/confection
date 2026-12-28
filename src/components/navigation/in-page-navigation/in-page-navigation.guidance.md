## When to use

- A page has 4 or more sections under headings and is longer than 2 screens, such as a guide, a policy, or a long project detail page.
- Users scan for one section and need to jump to it, then know where they are on the page.

## When not to use

- The page fits on 1 or 2 screens: show the content.
- The sections are views that replace each other: use `tabs`.
- The links go to other pages: use `side-navigation`.
- The content is a flat list of questions that users open one at a time: use `accordion`.

## Content rules

1. Each label is the text of the section heading, shortened to 1 to 5 words.
2. Use sentence case and no final period.
3. List the sections in page order. List at most 10 sections and 1 level of nesting.
4. The heading is always "On this page".

## Accessibility

- 1.3.1 Info and relationships: a `nav` with an accessible name that holds a list. The current link has `aria-current="location"`.
- 1.4.1 Use of color: the current link is also semibold and has a bar.
- 1.4.3 Contrast (minimum): link text meets 4.5:1 in every state in both modes.
- 2.4.1 Bypass blocks: the list lets keyboard users skip to a section.
- 2.4.3 Focus order: choosing a link moves focus to the section heading.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every link is at least 32 px tall.
- 2.3.3 Animation from interactions: the scroll is immediate with reduced motion.
- ARIA pattern: None.

## Related items

- `side-navigation`: links to other pages.
- `tabs`: views that replace each other.
- `accordion`: sections that open and close.
- `table-of-contents`: a list at the start of a document that takes its entries and numbers from the `section` elements by itself.
- `heading`: the target of each link.
