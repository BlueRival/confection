import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Account, product, and logo",
    tag: "bx-site-identifier",
    settings: {"account": "Example service", "product": "Example hosting", "links": [{"label": "Privacy", "href": "#privacy"}, {"label": "Refund policy", "href": "#refunds"}, {"label": "Terms and conditions", "href": "#terms"}, {"label": "Contact us", "href": "#contact"}, {"label": "Accessibility statement", "href": "#accessibility"}]},
    html: "<svg slot=\"logo\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" role=\"img\" aria-label=\"Example service logo\"><circle cx=\"32\" cy=\"32\" r=\"28\" style=\"fill: var(--bx-color-text-on-brand)\"/><circle cx=\"32\" cy=\"32\" r=\"13\" style=\"fill: none; stroke: var(--bx-color-background-brand); stroke-width: 6\"/><circle cx=\"32\" cy=\"32\" r=\"4\" style=\"fill: var(--bx-color-background-brand)\"/></svg>",
  },
  {
    name: "No product",
    tag: "bx-site-identifier",
    settings: {"account": "Example service", "links": [{"label": "Privacy", "href": "#privacy"}, {"label": "Refund policy", "href": "#refunds"}, {"label": "Terms and conditions", "href": "#terms"}]},
    html: "<svg slot=\"logo\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" role=\"img\" aria-label=\"Example service logo\"><rect x=\"8\" y=\"8\" width=\"48\" height=\"48\" rx=\"6\" style=\"fill: var(--bx-color-text-on-brand)\"/><circle cx=\"32\" cy=\"32\" r=\"13\" style=\"fill: none; stroke: var(--bx-color-background-brand); stroke-width: 6\"/><circle cx=\"32\" cy=\"32\" r=\"4\" style=\"fill: var(--bx-color-background-brand)\"/></svg>",
  },
  {
    name: "With a statement and no logo",
    tag: "bx-site-identifier",
    settings: {"account": "Example service", "product": "Example hosting", "statement": "An official example website", "links": [{"label": "Privacy", "href": "#privacy"}, {"label": "Refund policy", "href": "#refunds"}, {"label": "Terms and conditions", "href": "#terms"}, {"label": "Contact us", "href": "#contact"}, {"label": "Accessibility statement", "href": "#accessibility"}]},
    html: "",
  },
];
