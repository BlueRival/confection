import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Three columns",
    html: "<div class=\"cf-container cf-container--flush\"><div class=\"cf-grid cf-grid--cols-3\"><div class=\"cf-card cf-card--subtle\"><p>Cell 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 3</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 4</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 5</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 6</p></div></div></div>",
  },
  {
    name: "Two columns, loose gap",
    html: "<div class=\"cf-container cf-container--flush\"><div class=\"cf-grid cf-grid--cols-2 cf-grid--loose\"><div class=\"cf-card cf-card--subtle\"><p>Cell 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 3</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 4</p></div></div></div>",
  },
  {
    name: "Four columns, tight gap",
    html: "<div class=\"cf-container cf-container--flush\"><div class=\"cf-grid cf-grid--cols-4 cf-grid--tight\"><div class=\"cf-card cf-card--subtle\"><p>Cell 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 3</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 4</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 5</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 6</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 7</p></div><div class=\"cf-card cf-card--subtle\"><p>Cell 8</p></div></div></div>",
  },
];
