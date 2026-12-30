## When to use

- A site or application has 3 or more levels of pages, such as accounts, projects, and a single project.
- The user arrives on a deep page from search or a shared link and needs to find the parent pages.

## When not to use

- The pages are peers on one level, such as the views of a single project: use `tabs`.
- The user moves through a sequence of steps: use `stepper`.
- The site has 1 or 2 levels: use a single `link` back to the parent.
- The user moves between pages of results: use `pagination`.

## Content rules

1. Link text is the page title, shortened to a name: "Projects", not "All projects in your account".
2. The first item is "Home". It links to the home page of the site or application.
3. The last item repeats the title of the current page.
4. Use sentence case. A proper name keeps its capitals: "Harbor Supply Company".
5. The back link says "Back to" and the parent's name: "Back to Projects".
6. Do not add a final separator or a trailing link for the current page.

## Accessibility

- 1.3.1 Info and relationships: the trail is an ordered list inside a `nav` with the label "Breadcrumb".
- 1.4.1 Use of color: links are underlined, and the current item is semibold plain text.
- 1.4.3 Contrast (minimum): link and current text meet 4.5:1 on the canvas and on a card in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): every link is at least 24 px tall, and the back link is 40 px tall.
- 4.1.2 Name, role, value: the current item sets `aria-current="page"`. Separators are drawn with CSS and are not in the accessibility tree.
- ARIA pattern: Breadcrumb (WAI-ARIA Authoring Practices).

## Related items

- `link`: the back link and the trail links are links.
- `tabs`: peers on one level.
- `pagination`: moves between pages of results.
- `band`: the breadcrumb sits below the band of the header, above the page title.
