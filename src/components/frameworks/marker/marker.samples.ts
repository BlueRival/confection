import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Discs for four participants",
    html: "<div class=\"bx-grid bx-grid--cols-2\"><bx-cell-grid rows=\"1\" columns=\"4\"><bx-cell-grid-cell column=\"1\"><span class=\"bx-marker bx-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"2\"><span class=\"bx-marker bx-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"3\"><span class=\"bx-marker bx-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"4\"><span class=\"bx-marker bx-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\"></span></bx-cell-grid-cell></bx-cell-grid></div>",
  },
  {
    name: "Squares and letters",
    html: "<div class=\"bx-grid bx-grid--cols-2\"><bx-cell-grid rows=\"1\" columns=\"4\"><bx-cell-grid-cell column=\"1\"><span class=\"bx-marker bx-marker--square bx-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"2\"><span class=\"bx-marker bx-marker--square bx-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"3\"><span class=\"bx-marker bx-marker--glyph bx-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\">A</span></bx-cell-grid-cell><bx-cell-grid-cell column=\"4\"><span class=\"bx-marker bx-marker--glyph bx-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\">B</span></bx-cell-grid-cell></bx-cell-grid></div>",
  },
  {
    name: "Outlined, ring, dashed, and preview",
    html: "<div class=\"bx-grid bx-grid--cols-2\"><bx-cell-grid rows=\"1\" columns=\"4\"><bx-cell-grid-cell column=\"1\"><span class=\"bx-marker bx-marker--outlined bx-marker--participant-1\" role=\"img\" aria-label=\"Participant 1\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"2\"><span class=\"bx-marker bx-marker--ring bx-marker--participant-2\" role=\"img\" aria-label=\"Participant 2\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"3\"><span class=\"bx-marker bx-marker--ring bx-marker--dashed bx-marker--participant-3\" role=\"img\" aria-label=\"Participant 3\"></span></bx-cell-grid-cell><bx-cell-grid-cell column=\"4\"><span class=\"bx-marker bx-marker--preview bx-marker--participant-4\" role=\"img\" aria-label=\"Participant 4\"></span></bx-cell-grid-cell></bx-cell-grid></div>",
  },
];
