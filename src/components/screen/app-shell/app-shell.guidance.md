## When to use

- Every authenticated application screen and every customer-facing page: the shell is the outer frame, and the other screen and page layouts fill its main region.
- A screen that needs persistent navigation between the sections of a service.
- A screen that needs the app header, and the footer in the same place on every page.

## When not to use

- A document, report, or slide: use the document or slide layouts.
- A full-screen task that must not show navigation, such as a signature step: keep the banner, header, and footer, and omit the side navigation (see "Variants and states").
- A marketing page outside a company service: use the company website templates.

## Content rules

1. The page header has 1 `h1` that names the screen: "Overview", "Pending approvals".
2. The eyebrow names the service or section. The lead text states the situation in 1 or 2 sentences with figures.
3. The primary action of the page is the first button after the title. There is 1 primary action per page.
4. The side navigation labels are nouns, in sentence case. The current page is marked with `aria-current="page"`.
5. The footer holds the same links on every page.

## Accessibility

- 2.4.1 Bypass blocks: the skip link is the first focusable element and the `main` landmark exists once.
- 1.3.1 Info and relationships: the title of `cf-page-header` is a real heading. `heading-level` sets its level (1 to 6, default 1). The skip link names a region inside the shell, so the shell moves focus to `main` itself when the link is used.
- 1.3.1 Info and relationships: the landmarks are `banner` (the header), `navigation` (primary and side, each with its own label), `main`, `complementary` (the pane, labelled), and `contentinfo` (the footer).
- 2.4.3 Focus order: the DOM order matches the visual order at every range.
- 2.4.11 Focus not obscured: the sticky header never covers the focused element, so `main` and anchors set a scroll margin equal to the header height.
- 1.4.10 Reflow: the shell has no sideways scrolling at 320 CSS pixels.
- 2.5.8 Target size: the navigation targets are at least 44 px high on narrow and default screens.
- ARIA pattern: Disclosure Navigation for the narrow side navigation.

## Related items

- `app-header`, `primary-navigation`, `side-navigation`, `app-footer`, `skip-link`: the regions.
- `dashboard`, `list-and-detail`, `settings-screen`, `split-panel-screen`: screens that fill the main region.
- `home-page`, `section-landing-page`, `list-page`, `detail-page`, `search-results-page`: pages that fill the main region.
