## When to use

- A page shows one subject, such as a service project, and splits it into 2 to 7 views that the user compares or revisits.
- The views have the same level of importance and the user needs only one at a time.
- The tab bar sits at the top of a card or a page section.

## When not to use

- The views are separate pages with their own address and their own place in the site: use `breadcrumb` and navigation links.
- The user moves through steps in an order: use `stepper`.
- The content is a long document with sections: use headings, or `accordion` for optional detail.
- The choice changes how a single control or list is shown, such as table or chart: use `button-group` with `selection`.

## Content rules

1. A tab label names the content in 1 to 3 words in sentence case: "Overview", "Security findings".
2. Do not use more than 7 tabs. Do not use tabs for fewer than 2 views.
3. Keep labels parallel: all nouns or all noun phrases.
4. A badge holds a count of items that need attention, such as open findings. Show 99+ for larger counts.
5. Keep the order of the tabs the same on every page of the same kind.
6. Do not put a form that spans several tabs under tabs. The user cannot see what they have not filled in.
7. Give every tab of a set an icon or none. The icon goes before the label and never replaces it.
8. Use vertical tabs when the labels are long or there are more tabs than fit in one row, such as in settings. Keep the row for 2 to 5 short labels.

## Accessibility

- 1.3.1 Info and relationships: the tab list, tabs, and panels carry the tablist, tab, and tabpanel roles. Each panel takes its name from its label.
- 1.4.1 Use of color: the selected tab has semibold text and a bottom indicator as well as color.
- 1.4.3 Contrast (minimum): tab text meets 4.5:1 on the surface in every state, in both modes.
- 1.4.11 Non-text contrast: the indicator meets 3:1 against the surface.
- 2.1.1 Keyboard: the left and right arrow keys, Home, and End move through the tabs. In vertical tabs the up and down arrow keys do.
- 2.4.3 Focus order: Tab goes from the selected tab into its panel.
- 2.4.7 Focus visible: the focus ring sits inside the tab and meets 3:1.
- 2.5.8 Target size (minimum): every tab is 48 px tall.
- 4.1.2 Name, role, value: `aria-selected` reports the selected tab. A disabled tab sets `aria-disabled`. Vertical tabs set `aria-orientation`.
- ARIA pattern: Tabs (WAI-ARIA Authoring Practices), automatic activation.

## Related items

- `breadcrumb`: shows where the page sits in the site.
- `link`: navigation between separate pages.
- `button-group` with `selection`: a choice that changes how one body of content is shown.
- `accordion`: panels the user opens one by one.
- `card`: the contained variant sits on a card header.
