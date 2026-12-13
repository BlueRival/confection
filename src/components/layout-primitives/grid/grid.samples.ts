import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Three columns",
    html: "<div class=\"bx-container bx-container--flush\"><div class=\"bx-grid bx-grid--cols-3\"><div class=\"bx-card bx-card--subtle\"><p>Cell 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 3</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 4</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 5</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 6</p></div></div></div>",
  },
  {
    name: "Two columns, loose gap",
    html: "<div class=\"bx-container bx-container--flush\"><div class=\"bx-grid bx-grid--cols-2 bx-grid--loose\"><div class=\"bx-card bx-card--subtle\"><p>Cell 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 3</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 4</p></div></div></div>",
  },
  {
    name: "Four columns, tight gap",
    html: "<div class=\"bx-container bx-container--flush\"><div class=\"bx-grid bx-grid--cols-4 bx-grid--tight\"><div class=\"bx-card bx-card--subtle\"><p>Cell 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 3</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 4</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 5</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 6</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 7</p></div><div class=\"bx-card bx-card--subtle\"><p>Cell 8</p></div></div></div>",
  },
];
